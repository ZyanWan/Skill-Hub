# 测试执行效率优化

> 测试效率直接影响开发体验和CI/CD成本，优化测试执行时间是测试工程化的重要课题。

> **权威来源**：本文档基于 Jest 官方性能优化指南、Vitest 官方文档、GitHub Actions 官方最佳实践整理。

---

## ⚠️ 版本说明

> **重要**：并行化和缓存策略随工具版本更新可能变化。

| 工具 | 当前稳定版本 | 官方文档 |
|------|-------------|----------|
| Jest | 29.x | [jestjs.io/docs/cli#--maxworkersnumstring](https://jestjs.io/docs/cli#--maxworkersnumstring) |
| Vitest | 1.x | [vitest.dev/config/#pool](https://vitest.dev/config/#pool) |
| Playwright | 1.40+ | [playwright.dev/docs/test-parallel](https://playwright.dev/docs/test-parallel) |

---

## 一、测试并行化执行

### 1. 并行化层级

| 层级 | 方法 | 工具 | 适用场景 |
|------|------|------|----------|
| **进程级** | 多进程并行运行测试文件 | Jest `--maxWorkers` | 单机多核 |
| **机器级** | 多台机器分片执行 | CI矩阵 | 大型测试套件 |
| **容器级** | Docker容器并行 | Kubernetes Job | 云环境 |
| **文件级** | 测试文件并行执行 | Vitest `--threads` | 默认开启 |

### 2. 并行化配置示例

```bash
# Jest 并行配置
jest --maxWorkers=4                    # 使用4个worker
jest --maxWorkers=50%                  # 使用50%的CPU核心
jest --shard=1/3                       # 分片1，共3片（CI矩阵）

# Vitest 配置
vitest --threads --pool=threads --poolOptions.threads.maxThreads=4

# Playwright 并行
npx playwright test --workers=4
```

### 3. CI矩阵分片配置

```yaml
# GitHub Actions 矩阵分片
jobs:
  test:
    strategy:
      matrix:
        shard: [1/4, 2/4, 3/4, 4/4]
    steps:
      - name: Run tests
        run: npm test -- --shard=${{ matrix.shard }}
```

### 4. 并行化注意事项

```markdown
## 可以并行
- 无状态测试
- 独立数据库事务
- Mock数据测试

## 需要串行
- 共享资源测试（文件系统、端口）
- 有顺序依赖的测试
- 全局状态修改的测试

## 解决方案
1. 使用 `test.serial()` 标记串行测试
2. 为并行测试创建独立资源
3. 使用 `--runInBand` 强制串行（调试用）
```

---

## 二、增量测试策略

### 1. 增量测试原理

```
代码变更 → 依赖分析 → 受影响测试识别 → 选择性执行
```

### 2. 实现方式

```bash
# Jest 增量测试
jest --changedSince=main               # 测试main分支后的变更
jest --changedSince=main --coverage    # 带覆盖率

# Nx 受影响项目测试
nx affected --target=test --base=main

# Turborepo 增量执行
turbo run test --filter='...[origin/main]'

# Vitest 相关测试
vitest related src/utils/format.ts     # 运行相关测试
```

### 3. 依赖图分析

```typescript
// 变更影响分析示例
// 变更文件: src/utils/format.ts
// 
// 依赖分析:
//   src/utils/format.ts 
//     ← src/components/UserCard.tsx 
//         ← __tests__/UserCard.test.tsx
//     ← src/services/api.ts 
//         ← __tests__/api.test.ts
//
// 执行: UserCard.test.tsx, api.test.ts
```

---

## 三、测试缓存策略

### 1. 缓存层级设计

| 缓存层级 | 内容 | 失效条件 | 工具 |
|----------|------|----------|------|
| **编译缓存** | TypeScript编译结果 | 源码变更 | `tsc --incremental` |
| **依赖缓存** | node_modules | package.json变更 | npm/yarn/pnpm |
| **测试结果缓存** | 测试通过/失败状态 | 相关代码变更 | Jest cache |
| **快照缓存** | 快照文件 | 组件输出变更 | Jest snapshot |

### 2. CI缓存配置

```yaml
# GitHub Actions 缓存配置
- name: Cache dependencies
  uses: actions/cache@v4
  with:
    path: |
      ~/.npm
      node_modules
      .jest-cache
    key: ${{ runner.os }}-deps-${{ hashFiles('package-lock.json') }}
    restore-keys: |
      ${{ runner.os }}-deps-

- name: Cache TypeScript
  uses: actions/cache@v4
  with:
    path: |
      *.tsbuildinfo
      .tsbuildinfo
    key: ${{ runner.os }}-ts-${{ hashFiles('**/*.ts', '**/*.tsx') }}
```

### 3. Jest缓存配置

```javascript
// jest.config.js
module.exports = {
  cache: true,
  cacheDirectory: '.jest-cache',
  clearMocks: true,
  resetMocks: true,
};
```

---

## 四、大型测试套件拆分策略

### 1. 测试金字塔执行策略

```
        △
       /E2E\        5-10%   验证完整业务流程，最慢（分钟级）
      /─────\
     /集成测试\      20-30%  验证模块间交互（秒级）
    /─────────\
   /  单元测试  \    60-70%  验证独立函数/组件，最快（毫秒级）
  /─────────────\
```

### 2. 分层执行配置

```yaml
# CI Pipeline 分层配置
stages:
  - quick-feedback    # 快速反馈（~2分钟）
  - thorough-test     # 完整测试（~10分钟）
  - e2e-test          # 端到端测试（~30分钟）

quick-feedback:
  script:
    - npm run lint
    - npm run type-check
    - npm run test:unit -- --changedSince=main
  rules:
    - if: $CI_PIPELINE_SOURCE == 'merge_request_event'

thorough-test:
  script:
    - npm run test:unit
    - npm run test:integration
  rules:
    - if: $CI_PIPELINE_SOURCE == 'merge_request_event'
    - when: on_success

e2e-test:
  script:
    - npm run test:e2e
  rules:
    - if: $CI_COMMIT_BRANCH == 'main'
    - when: manual
```

### 3. 测试分组策略

```javascript
// 按类型分组
// package.json
{
  "scripts": {
    "test:unit": "jest --testPathPattern=unit",
    "test:integration": "jest --testPathPattern=integration",
    "test:e2e": "playwright test",
    "test:all": "npm run test:unit && npm run test:integration && npm run test:e2e"
  }
}
```

---

## 五、慢测试优化策略

### 1. 常见慢测试原因

| 原因 | 表现 | 解决方案 |
|------|------|----------|
| **大量数据准备** | beforeEach创建大量数据 | 使用工厂模式、延迟加载 |
| **真实网络请求** | 每次测试都请求API | Mock网络请求 |
| **数据库操作** | 真实数据库写入 | 使用内存数据库、事务回滚 |
| **等待超时** | 固定等待时间过长 | 使用智能等待 |
| **重复初始化** | 每个测试都初始化 | 提取到beforeAll |

### 2. 优化示例

```javascript
// ❌ 慢测试
describe('UserService', () => {
  let service;
  
  beforeEach(async () => {
    // 每个测试都创建数据库连接
    const db = await createDatabase();
    service = new UserService(db);
    // 等待固定时间
    await new Promise(r => setTimeout(r, 1000));
  });
  
  it('test1', () => { /* ... */ });
  it('test2', () => { /* ... */ });
});

// ✅ 优化后
describe('UserService', () => {
  let service;
  let db;
  
  beforeAll(async () => {
    // 只创建一次
    db = await createInMemoryDatabase();
    service = new UserService(db);
  });
  
  beforeEach(async () => {
    // 快速清理
    await db.clear();
  });
  
  it('test1', () => { /* ... */ });
  it('test2', () => { /* ... */ });
});
```

---

## 六、执行效率监控

### 1. Jest性能报告

```bash
# 生成性能报告
jest --json --outputFile=test-results.json

# 查看慢测试
jest --slowTestThreshold=1000  # 标记超过1秒的测试
```

### 2. 性能指标监控

| 指标 | 目标值 | 监控方式 |
|------|--------|----------|
| **单元测试平均时间** | <100ms | Jest reporter |
| **集成测试平均时间** | <1s | Jest reporter |
| **E2E测试平均时间** | <30s | Playwright reporter |
| **总测试时间** | <10min | CI日志 |
| **增量测试时间** | <2min | CI日志 |
