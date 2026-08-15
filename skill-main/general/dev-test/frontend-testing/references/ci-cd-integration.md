# CI/CD 集成指南

> **权威来源**：本文档基于 GitHub Actions 官方文档、GitLab CI/CD 文档、以及 DORA（DevOps Research and Assessment）的持续交付最佳实践整理。

---

## ⚠️ 版本说明

> **重要**：CI/CD 工具和 Actions 版本更新频繁，使用前请务必查阅官方文档确认最新版本。

| 工具 | 当前推荐版本 | 官方文档 |
|------|-------------|----------|
| GitHub Actions | actions/checkout@v4, actions/setup-node@v4 | [docs.github.com/actions](https://docs.github.com/en/actions) |
| GitLab CI | GitLab 17.x | [docs.gitlab.com/ee/ci](https://docs.gitlab.com/ee/ci/) |
| Jest | Jest 29.x | [jestjs.io](https://jestjs.io/docs/getting-started) |
| Playwright | Playwright 1.40+ | [playwright.dev/docs/ci](https://playwright.dev/docs/ci) |

---

## 一、GitHub Actions 基础配置

### 单元测试工作流

```yaml
name: Unit Tests

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm test
      
      - name: Upload coverage
        uses: codecov/codecov-action@v4
        with:
          files: ./coverage/lcov.info
          flags: unittests
```

---

## 二、带覆盖率门禁的配置

### 覆盖率检查

```yaml
name: Test with Coverage Gate

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests with coverage
        run: npm test -- --coverage
        
      - name: Coverage check
        run: |
          npx jest-coverage-check \
            --coverage-map 'coverage/coverage-final.json' \
            --threshold-type line \
            --threshold-value 80
```

### 阈值配置

```javascript
// jest.config.js
module.exports = {
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70
    },
    './src/components/':
    {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    }
  }
};
```

---

## 三、Playwright E2E 测试配置

### 基础 E2E 工作流

```yaml
name: E2E Tests

on: [push, pull_request]

jobs:
  e2e:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Install Playwright browsers
        run: npx playwright install --with-deps
      
      - name: Start dev server
        run: npm run dev &
        env:
          CI: true
      
      - name: Run E2E tests
        run: npx playwright test
        
      - name: Upload test results
        if: always()
        uses: actions/upload-artifact@v3
        with:
          name: playwright-report
          path: playwright-report/
```

---

## 四、多浏览器测试

```yaml
name: Cross Browser Tests

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        browser: [chromium, firefox, webkit]
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Install Playwright
        run: npx playwright install ${{ matrix.browser }}
      
      - name: Run tests
        run: npx playwright test --project=${{ matrix.browser }}
```

---

## 五、并行测试加速

### 矩阵策略

```yaml
jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        shard: [1, 2, 3, 4]
    
    steps:
      - name: Run test shard ${{ matrix.shard }}
        run: npm test -- --shard=${{ matrix.shard }}/4
```

### Jest 并行配置

```javascript
// jest.config.js
module.exports = {
  maxWorkers: '50%',
  workerIdleMemoryLimit: '512MB'
};
```

---

## 六、定时测试报告

```yaml
name: Daily Test Report

on:
  schedule:
    - cron: '0 2 * * *'

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Generate coverage report
        run: npm test -- --coverage --coverageReporters=html
      
      - name: Upload HTML report
        uses: actions/upload-artifact@v3
        with:
          name: coverage-report
          path: coverage/lcov-report/
      
      - name: Comment PR with coverage
        if: github.event_name == 'pull_request'
        uses: romeovs/lcov-reporter-action@v0.2.1
        with:
          lcovFile: coverage/lcov.info
          output: 'comment'
```

---

## 七、Docker 环境测试

### Dockerfile

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

RUN npm test -- --coverage --passWithNoTests

EXPOSE 3000

CMD ["npm", "run", "dev"]
```

### Docker Compose 测试服务

```yaml
version: '3.8'

services:
  app:
    build: .
    depends_on:
      - db
      - redis
    
  test:
    build: .
    command: npm test
    volumes:
      - ./coverage:/app/coverage
```

---

## 八、GitLab CI 示例

```yaml
stages:
  - test

test:
  stage: test
  image: node:20
  cache:
    key: ${CI_COMMIT_REF_SLUG}
    paths:
      - node_modules/
  
  script:
    - npm ci
    - npm test -- --coverage
  
  coverage: '/All files[^|]*\|[^|]*\s+([\d\.]+)/'
  
  artifacts:
    reports:
      junit: junit.xml
      coverage_report:
        coverage_format: cobertura
        path: coverage/cobertura-coverage.xml
```

---

## 九、常见 CI 问题排查

| 问题 | 解决方案 |
|-----|---------|
| 超时 | 增加 `CI=true` 减少动画等待 |
| 内存不足 | 使用 `--maxWorkers=2` 限制并行 |
| 截图丢失 | 使用 `artifacts` 上传报告 |
| 随机失败 | 使用 `--runInBand` 串行执行 |
