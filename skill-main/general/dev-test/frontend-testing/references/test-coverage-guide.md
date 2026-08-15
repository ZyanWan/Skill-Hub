# 测试覆盖率指南

> **权威来源**：本文档基于 Jest 官方文档、Istanbul 覆盖率工具文档、以及 Martin Fowler 的测试覆盖率文章整理。

---

## ⚠️ 版本说明

> **重要**：覆盖率工具和配置语法随版本更新可能变化。

| 工具 | 当前稳定版本 | 官方文档 |
|------|-------------|----------|
| Jest | 29.x | [jestjs.io/docs/configuration#collectcoverage-boolean](https://jestjs.io/docs/configuration#collectcoverage-boolean) |
| Vitest | 1.x | [vitest.dev/config/#coverage](https://vitest.dev/config/#coverage) |
| Istanbul/nyc | 15.x | [istanbul.js.org](https://istanbul.js.org/) |

---

## 一、覆盖率类型

| 类型 | 说明 | 优先级 |
|-----|------|-------|
| 语句覆盖率 | 代码行被执行的比例 | P0 |
| 分支覆盖率 | 条件分支真/假都被测试 | P0 |
| 函数覆盖率 | 每个函数被调用 | P1 |
| 路径覆盖率 | 所有代码路径被覆盖 | P2 |

---

## 二、Jest 覆盖率配置

### 基础配置

```javascript
// jest.config.js
module.exports = {
  collectCoverage: true,
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70
    }
  },
  coverageProvider: 'v8',
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/index.{js,ts}'
  ]
};
```

### Vitest 配置

```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      thresholds: {
        lines: 70,
        functions: 70,
        branches: 70,
        statements: 70
      }
    }
  }
});
```

---

## 三、LLM 生成测试的覆盖率策略

### P0 必测场景（保证基础覆盖）

```javascript
describe('覆盖率必测场景', () => {
  // 1. 默认渲染
  it('renders with default props', () => {
    render(<Component />);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  // 2. 所有 props 组合
  it('renders with all props', () => {
    render(<Component title="Test" loading={false} />);
  });

  // 3. 所有条件分支
  it('shows loading state', () => {
    render(<Component loading={true} />);
    expect(screen.getByText('加载中')).toBeInTheDocument();
  });

  it('shows error state', () => {
    render(<Component error={new Error('failed')} />);
    expect(screen.getByText('failed')).toBeInTheDocument();
  });
});
```

### P1 边界覆盖（提升质量）

```javascript
describe('边界条件覆盖', () => {
  it('handles null user', () => {
    render(<UserCard user={null} />);
    expect(screen.getByText('暂无数据')).toBeInTheDocument();
  });

  it('handles empty array', () => {
    render(<UserList users={[]} />);
    expect(screen.getByText('暂无数据')).toBeInTheDocument();
  });

  it('handles undefined props', () => {
    render(<Component optionalProp={undefined} />);
  });
});
```

---

## 四、覆盖率报告解读

### 命令行输出

```bash
npm test -- --coverage
```

**关键指标：**
- `Stmts` - 语句覆盖率
- `Branch` - 分支覆盖率  
- `Funcs` - 函数覆盖率
- `Lines` - 行覆盖率

### HTML 报告

```bash
npm test -- --coverage --coverageReporters=html
# 打开 coverage/lcov-report/index.html
```

**红色标记：** 未被测试覆盖的代码行

---

## 五、提升覆盖率的步骤

### Step 1: 运行覆盖率检测

```bash
npm test -- --coverage --coverageReporters=json
```

### Step 2: 分析未覆盖代码

使用 HTML 报告定位：
1. 打开 `coverage/lcov-report/index.html`
2. 找到红色标记的文件
3. 识别未覆盖的分支/行

### Step 3: 添加缺失测试

```javascript
// 原始：三元表达式只覆盖了 true 分支
const status = isActive ? 'active' : 'inactive';

// 补充分支测试
it('renders inactive state', () => {
  render(<Component isActive={false} />);
  expect(screen.getByText('inactive')).toBeInTheDocument();
});
```

### Step 4: 验证提升

```bash
npm test -- --coverage --updateSnapshot
```

---

## 六、推荐覆盖率目标

| 项目阶段 | 语句 | 分支 | 函数 | 行 |
|---------|-----|------|-----|-----|
| 新项目 | ≥80% | ≥70% | ≥80% | ≥80% |
| 成熟项目 | ≥90% | ≥80% | ≥90% | ≥90% |
| 核心业务 | ≥95% | ≥90% | ≥95% | ≥95% |

---

## 七、常见覆盖问题

### 问题 1: 私有方法未覆盖

```javascript
// ❌ 尝试测试私有方法
const result = component.find('handleClick').call(instance);

// ✅ 只测试公开行为
fireEvent.click(screen.getByRole('button'));
expect(onSubmit).toHaveBeenCalled();
```

### 问题 2: Error Boundary 未覆盖

```javascript
describe('Error Boundary', () => {
  it('catches render errors', () => {
    const ErrorBoundary = require('./ErrorBoundary').default;
    render(
      <ErrorBoundary>
        <BrokenComponent />
      </ErrorBoundary>
    );
    expect(screen.getByText('出错了')).toBeInTheDocument();
  });
});
```

### 问题 3: 异步代码覆盖

```javascript
it('handles async data', async () => {
  const mockData = { id: 1, name: 'Test' };
  fetchUser.mockResolvedValue(mockData);
  
  render(<UserProfile userId={1} />);
  
  await waitFor(() => {
    expect(screen.getByText('Test')).toBeInTheDocument();
  });
});
```

---

## 八、覆盖率与测试质量

| 指标 | 说明 |
|-----|------|
| 高覆盖 + 低质量 | 测试只跑过代码，未验证行为 |
| 低覆盖 + 高质量 | 关键路径充分验证 |
| 高覆盖 + 高质量 | 理想状态 |

**核心原则：** 覆盖率是手段不是目的，优先覆盖用户交互路径。
