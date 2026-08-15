# Frontend Testing Scripts

辅助脚本工具集，用于提高测试生成效率。支持 React、Vue、Angular 三大框架。

## 脚本列表

### 1. analyze-component.js - 组件结构分析

分析组件的 Props、State、Events 等结构信息。

```bash
node analyze-component.js <组件文件路径>
```

**支持框架：**
| 框架 | 文件类型 |
|------|----------|
| React | .jsx, .tsx, .js |
| Vue | .vue |
| Angular | .ts (含 @Component) |

**输出示例：**
```json
{
  "type": "react",
  "props": ["user", "onEdit", "loading"],
  "state": [{ "name": "count", "initialValue": "0" }],
  "events": [{ "name": "onClick", "handler": "handleClick" }],
  "hooks": ["useState", "useEffect"]
}
```

---

### 2. generate-test-template.js - 测试模板生成

根据组件分析结果生成测试代码模板。

```bash
node generate-test-template.js <组件文件路径> [选项]
```

**选项：**
| 选项 | 说明 | 默认值 |
|------|------|--------|
| --runner=jest\|vitest | 测试运行器 | jest |
| --e2e | 生成 E2E 测试模板 | false |
| --route=/path | E2E 测试路由 | / |
| --framework=playwright\|cypress | E2E 框架 | playwright |

**示例：**
```bash
# 生成 React 测试 (Jest)
node generate-test-template.js src/UserCard.jsx

# 生成 Vue 测试 (Vitest)
node generate-test-template.js src/UserCard.vue --runner=vitest

# 生成 E2E 测试 (Playwright)
node generate-test-template.js src/Login.jsx --e2e --route=/login
```

---

### 3. validate-test.js - 测试代码验证

验证测试代码是否符合规范，支持多测试框架。

```bash
node validate-test.js <测试文件路径>
```

**支持框架：**
- Jest
- Vitest
- Playwright
- Cypress

**检查规则：**
| 规则 | 说明 |
|------|------|
| R001 | 选择器稳定性 (data-testid/语义化选择器) |
| R002 | 测试清理 (beforeEach/beforeAll) |
| R003 | 边界条件测试 |
| R004 | 异步处理规范 |
| R005 | Mock 使用 |
| R006 | 测试分组 (describe) |
| R007 | 命名规范 (should_xxx_when_xxx) |
| R008 | 断言存在 |
| R009 | 禁止模式检查 |
| **R010** | **防幻觉API检查** - 检测虚构的API |
| **R011** | **导入语句检查** - 验证导入正确性 |
| **R012** | **断言有效性** - 检测过于宽松的断言 |

**输出示例：**
```
========================================
测试文件验证报告: UserCard.test.jsx
检测到框架: jest
得分: 78% (7/9)
========================================

详细结果:
  [R001] 选择器稳定性: ✅ 使用了稳定选择器
  [R002] 测试清理: ✅ 包含测试清理逻辑
  [R003] 边界条件: ⚠️ 建议添加边界条件测试
  ...

摘要:
  ✅ 通过: 7 项
  ⚠️ 警告: 2 项
```

---

### 4. run-benchmark.js - Benchmark 测试

运行 skill 包的效果评估。

```bash
node run-benchmark.js [--iterations=3] [--warmup=1]
```

---

### 5. fix-test.js - 测试修复建议

分析测试错误并提供修复建议。

```bash
# 分析错误输出并获取修复建议
node fix-test.js --fix "<错误信息>"

# 分析测试代码并给出改进建议
node fix-test.js --analyze <测试文件路径>
```

**选项：**
| 选项 | 说明 |
|------|------|
| --fix | 分析错误信息并提供修复建议 |
| --analyze | 分析测试文件并给出改进建议 |
| --framework=jest\|playwright | 指定测试框架 |

**使用示例：**
```bash
# 获取特定错误的修复建议
node fix-test.js --fix "Unable to find role=button"

# 分析测试文件
node fix-test.js --analyze tests/unit/components/UserCard.test.jsx
```

**支持的错误类型：**
- 元素未找到 (Unable to find role)
- Mock 未调用 (Mock function not called)
- 异步超时 (Timeout - Async callback)
- 多元素匹配 (Multiple elements found)
- 模块未找到 (Cannot find module)
- 网络错误 (ERR_CONNECTION_REFUSED)

---

## 使用场景

### 场景 1：快速生成测试模板

```bash
# 分析组件
node analyze-component.js src/components/UserCard.jsx

# 生成测试模板（输出到 tests 目录）
node generate-test-template.js src/components/UserCard.jsx > tests/unit/components/UserCard.test.jsx
```

### 场景 2：验证测试质量

```bash
# 验证单个测试文件
node validate-test.js tests/unit/components/UserCard.test.jsx

# 在 CI 中使用（得分低于 70 返回非零退出码）
node validate-test.js tests/unit/components/UserCard.test.jsx || exit 1
```

### 场景 3：多框架项目

```bash
# React 项目
node generate-test-template.js src/Button.tsx --runner=jest

# Vue 项目
node generate-test-template.js src/Button.vue --runner=vitest

# Angular 项目
node generate-test-template.js src/button.component.ts
```

---

## 通用性说明

所有脚本均支持：

1. **三大前端框架**：React、Vue、Angular
2. **多测试框架**：Jest、Vitest、Playwright、Cypress
3. **自动检测**：根据文件扩展名和内容自动识别框架类型
4. **错误处理**：文件不存在、解析失败等异常情况均有友好提示
5. **零依赖**：仅使用 Node.js 内置模块，无需安装额外依赖
