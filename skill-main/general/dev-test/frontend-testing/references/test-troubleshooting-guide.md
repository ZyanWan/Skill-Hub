# 测试错误排查指南

> **权威来源**：本文档基于 Jest 官方文档、Testing Library 故障排除指南、Playwright 官方调试文档整理。

---

## ⚠️ AI使用注意

> **AI在参考本文档修复测试错误时，必须注意：**

1. **验证错误信息**：确保错误信息与实际问题匹配
2. **检查版本兼容性**：不同版本的错误信息可能不同
3. **不要虚构解决方案**：只使用官方文档确认的修复方法

---

## 一、测试运行错误

### Error: Cannot find module

```
Error: Cannot find module '@testing-library/react'
```

**原因：** 依赖未安装

**解决：**
```bash
npm install @testing-library/react @testing-library/jest-dom --save-dev
```

---

### Error: ENOENT: no such file or directory

```
ENOENT: no such file or directory, open 'jest.config.js'
```

**原因：** 配置文件不存在

**解决：**
```bash
# 创建基础配置
npx jest --init
```

---

### Error: Timeout - Async callback was not invoked

```
Error: Timeout - Async callback was not invoked within 5000 ms
```

**原因：** 异步测试未正确等待

**解决：**
```javascript
// ❌ 错误写法
it('fetches data', () => {
  fetchData();
  expect(screen.getByText('data')).toBeInTheDocument();
});

// ✅ 正确写法
it('fetches data', async () => {
  render(<Component />);
  await waitFor(() => {
    expect(screen.getByText('data')).toBeInTheDocument();
  });
});
```

---

## 二、渲染相关错误

### Warning: An update to Component inside a test

```
Warning: An update to Component inside a test was not wrapped in act(...)
```

**原因：** 状态更新后未等待渲染完成

**解决：**
```javascript
// ✅ 使用 waitFor 包装
await waitFor(() => {
  expect(screen.getByText('Updated')).toBeInTheDocument();
});

// ✅ 或使用 findBy（自带等待）
const element = await screen.findByText('Updated');
```

---

### Error: Unable to find role="button"

```
Unable to find role="button"
```

**排查步骤：**
1. 检查组件是否渲染成功
2. 检查按钮是否有 role 属性
3. 使用 `screen.debug()` 查看 DOM

```javascript
it('renders button', () => {
  render(<Component />);
  screen.debug(); // 打印当前 DOM
  expect(screen.getByRole('button')).toBeInTheDocument();
});
```

---

### Error: Multiple elements found

```
Unable to find an accessible element with the role "button"
```

**原因：** 存在多个匹配元素

**解决：**
```javascript
// ✅ 使用 getAllBy 或添加 name 选项
const buttons = screen.getAllByRole('button');
expect(buttons).toHaveLength(2);

screen.getByRole('button', { name: '提交' });
```

---

## 三、Mock 相关错误

### Error: Mock function not called

```
Expected number of calls: 1
Received number of calls: 0
```

**排查步骤：**
1. 检查 mock 是否正确传入
2. 检查事件是否正确触发
3. 检查回调是否被调用

```javascript
const mockFn = jest.fn();

it('calls onSubmit', () => {
  render(<Form onSubmit={mockFn} />);
  
  fireEvent.click(screen.getByRole('button'));
  
  // ✅ 在断言前添加调试
  console.log('Calls:', mockFn.mock.calls);
  expect(mockFn).toHaveBeenCalled();
});
```

---

### Error: Module not found

```
Cannot find module '../api' from mock
```

**解决：**
```javascript
// ✅ 使用绝对路径或检查路径
jest.mock('../api/user', () => ({
  fetchUser: jest.fn()
}));
```

---

### Error: TypeError: jest.fn is not a function

```
TypeError: jest.fn is not a function
```

**原因：** 未正确引入 jest

**解决：**
```javascript
// 检查是否在 jest 环境
// jest.config.js 添加:
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js']
};

// jest.setup.js
import '@testing-library/jest-dom';
```

---

## 四、异步测试问题

### Flaky Test: 测试不稳定

**常见原因：**
- 异步操作未等待
- 随机数据未固定
- 定时器未控制

**解决：**
```javascript
// 固定随机种子
it('test with fixed random', () => {
  Math.random = jest.fn(() => 0.5);
});

// 控制定时器
jest.useFakeTimers();
act(() => {
  component.doSomething();
});
jest.runAllTimers();

// 使用测试数据工厂
const createUser = (overrides) => ({
  id: 1,
  name: 'Test User',
  ...overrides
});
```

---

### Error: UnhandledPromiseRejection

```
UnhandledPromiseRejection: Unhandled promise rejection
```

**解决：**
```javascript
// 在测试中添加 catch
it('handles error', async () => {
  const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
  
  fetchUser.mockRejectedValue(new Error('failed'));
  
  render(<Component />);
  
  await waitFor(() => {
    expect(consoleSpy).toHaveBeenCalled();
  });
  
  consoleSpy.mockRestore();
});
```

---

## 五、Playwright E2E 错误

### Error: Target closed

```
Error: Target closed: connected to http://localhost:3000
```

**原因：** 页面/浏览器意外关闭

**解决：**
```javascript
// ✅ 添加错误处理
test('example', async ({ page }) => {
  page.on('close', () => console.log('Page closed'));
  page.on('crash', () => console.log('Page crashed'));
  
  await page.goto('http://localhost:3000');
});
```

---

### Error: Locator not found

```
Error: Error: strict mode violation: found 2 elements
```

**解决：**
```javascript
// ✅ 使用更精确的定位器
await page.locator('button.primary').first().click();
await page.getByRole('button', { name: 'Submit' }).click();
await page.locator('form').locator('button[type="submit"]').click();
```

---

### Error: Network request failed

```
net::ERR_CONNECTION_REFUSED
```

**解决：**
```javascript
// 配置全局请求拦截
test.beforeEach(async ({ page }) => {
  await page.route('**/api/**', route => {
    route.fulfill({
      status: 200,
      body: JSON.stringify({ data: 'mocked' })
    });
  });
});
```

---

## 六、调试技巧

### screen.debug()

```javascript
// 打印当前 DOM
screen.debug();

// 打印特定元素
screen.debug(screen.getByRole('button'));
```

---

### Jest Debug

```javascript
// 暂停测试进入调试模式
it('debug test', () => {
  debugger;
  render(<Component />);
});

// 使用 --inspect-brk 运行
node --inspect-brk node_modules/.bin/jest
```

---

### Playwright Debug

```bash
# 使用 Playwright UI 模式
npx playwright test --ui

# 使用 PWDEBUG
PWDEBUG=1 npx playwright test
```

---

## 七、性能问题

### 测试运行慢

| 问题 | 解决方案 |
|-----|---------|
| 重复 render | 使用 `describe` 级别的 `beforeEach` |
| 重复 mock | 使用 `jest.mock` 在文件顶部 |
| 串行执行 | 使用 `maxWorkers` 并行 |

```javascript
// ✅ 优化：提取公共 mock
jest.mock('../api', () => ({
  fetchUser: jest.fn()
}));

describe('Component', () => {
  beforeEach(() => {
    fetchUser.mockClear();
  });
});
```

---

### 内存泄漏

```javascript
// ✅ 每次测试后清理
afterEach(() => {
  cleanup();
});

// 或使用 testing-library 的 auto-cleanup
import '@testing-library/jest-dom';
```
