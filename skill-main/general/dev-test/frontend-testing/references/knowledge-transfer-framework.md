# AI测试知识迁移框架

> 将人类测试经验系统化地迁移给AI，使AI能够熟练借鉴和应用测试最佳实践。

> **权威来源**：本文档基于 Kent C. Dodds 的 Testing Library 设计哲学、Martin Fowler 的测试文章、以及 Google Testing Blog 的方法论整理。

---

## ⚠️ AI防幻觉核心原则

> **AI在使用本框架时，必须遵守以下核心原则：**

1. **知识验证**：所有知识点必须与官方文档交叉验证
2. **示例适配**：示例代码必须根据实际项目调整
3. **禁止虚构**：不得虚构不存在的API、方法或最佳实践
4. **版本检查**：确保使用的API在当前版本中存在

---

## 一、知识迁移核心框架

```
┌─────────────────────────────────────────────────────────────┐
│                    AI测试知识迁移框架                         │
├─────────────────────────────────────────────────────────────┤
│  Layer 1: 知识结构化                                         │
│  - 将隐性经验显性化                                          │
│  - 建立概念映射和决策树                                      │
├─────────────────────────────────────────────────────────────┤
│  Layer 2: 指令工程化                                         │
│  - 设计可执行的Prompt模板                                    │
│  - 构建上下文注入机制                                        │
├─────────────────────────────────────────────────────────────┤
│  Layer 3: 示例驱动                                           │
│  - 提供高质量代码示例                                        │
│  - 建立模式匹配库                                            │
├─────────────────────────────────────────────────────────────┤
│  Layer 4: 反馈闭环                                           │
│  - 验证AI输出质量                                            │
│  - 持续优化知识库                                            │
└─────────────────────────────────────────────────────────────┘
```

---

## 二、决策树结构化

### 1. Mock决策树（AI可执行版本）

```markdown
## Mock决策树

当需要决定是否Mock某个依赖时，按以下流程判断：

1. 该依赖是否为外部第三方服务？
   ├─ 是 → 必须Mock
   │      理由：不稳定、有配额、可能收费
   └─ 否 → 继续

2. 该依赖是否涉及网络请求？
   ├─ 是 → 使用Mock Server或录制回放
   └─ 否 → 继续

3. 该依赖是否为时间/随机数？
   ├─ 是 → Mock以确保可重复性
   └─ 否 → 继续

4. 该依赖是否为数据库？
   ├─ 是 → 使用测试容器（真实依赖）
   │      理由：验证SQL、事务、约束
   └─ 否 → 继续

5. 该依赖是否为内部业务逻辑？
   ├─ 是 → 使用真实实现
   │      理由：避免Mock实现细节
   └─ 否 → 评估具体场景

输出格式：
- 决策结果：[Mock/真实]
- 理由：[一句话说明]
- 推荐工具：[具体工具名]
```

### 2. 测试类型选择决策树

```markdown
## 测试类型选择决策树

当需要决定使用哪种测试类型时：

1. 是否需要验证完整用户流程？
   ├─ 是 → E2E测试
   └─ 否 → 继续

2. 是否涉及多个模块/服务交互？
   ├─ 是 → 集成测试
   └─ 否 → 继续

3. 是否是独立函数/组件？
   ├─ 是 → 单元测试
   └─ 否 → 评估具体场景

输出格式：
- 测试类型：[单元/集成/E2E]
- 测试框架：[Jest/Vitest/Playwright]
- 预计执行时间：[毫秒/秒/分钟]
```

---

## 三、模式模板化

### 1. 测试数据工厂模板

```markdown
## 测试数据工厂模板

当需要创建测试数据时，按以下结构输出：

### 输入要求
- 实体名称：{{entity_name}}
- 必填字段：{{required_fields}}
- 可选字段：{{optional_fields}}
- 关联实体：{{related_entities}}

### 输出规范
```typescript
import { defineFactory } from 'test-data-bot';
import { faker } from '@faker-js/faker';

export const {{entity_name}}Factory = defineFactory('{{entity_name}}', {
  // 必填字段 - 使用faker生成
  {{#each required_fields}}
  {{this.name}}: () => faker.{{this.faker_method}},
  {{/each}}
  
  // 可选字段 - 提供默认值
  {{#each optional_fields}}
  {{this.name}}: () => {{this.default_value}},
  {{/each}}
});
```

### 质量检查清单
- [ ] 所有必填字段已定义
- [ ] 使用合适的faker方法（类型匹配）
- [ ] 创建了必要的变体工厂
- [ ] 关联实体通过工厂创建
```

### 2. 组件测试模板

```markdown
## 组件测试模板

当需要为组件生成测试时，按以下结构输出：

### 分析阶段
1. 组件类型：[展示/容器/表单/高阶]
2. Props列表：[{ name, type, required, default }]
3. State列表：[{ name, type, initialValue }]
4. 事件处理：[{ eventName, handler, params }]
5. 副作用：[useEffect/订阅/定时器/异步请求]

### 测试结构
```typescript
describe('{{ComponentName}}', () => {
  describe('基础渲染', () => {
    it('should render with default props', () => {
      const props = {{Entity}}Factory.build();
      render(<{{ComponentName}} {...props} />);
      expect(screen.getByRole('...')).toBeInTheDocument();
    });
  });
  
  describe('交互测试', () => {
    it('should handle click event', async () => {
      const mockHandler = jest.fn();
      render(<{{ComponentName}} onClick={mockHandler} />);
      await userEvent.click(screen.getByRole('button'));
      expect(mockHandler).toHaveBeenCalledTimes(1);
    });
  });
  
  describe('边界条件', () => {
    it('should handle empty data', () => {
      render(<{{ComponentName}} data={[]} />);
      expect(screen.getByText('暂无数据')).toBeInTheDocument();
    });
  });
});
```
```

---

## 四、上下文注入机制

### AI测试上下文协议

```markdown
## AI测试上下文协议

当AI执行测试相关任务时，必须先收集以下上下文：

### 项目上下文
```json
{
  "framework": "React | Vue | Angular | Node",
  "test_runner": "Jest | Vitest | Mocha | Playwright",
  "styling": "CSS Modules | Tailwind | Styled-components",
  "state_management": "Redux | Zustand | Pinia | None"
}
```

### 测试策略上下文
```json
{
  "coverage_target": 80,
  "test_pyramid": {
    "unit": 70,
    "integration": 20,
    "e2e": 10
  },
  "mock_policy": "conservative",
  "data_strategy": "factory"
}
```

### 任务上下文
```json
{
  "task_type": "new_feature | bug_fix | refactor | test_improvement",
  "affected_files": ["list", "of", "files"],
  "related_tests": ["existing", "test", "files"]
}
```

### 输出规范
根据上下文组合，选择对应的输出模板：
- React + Jest → RTL模板
- Vue + Vitest → VTU模板
- E2E需求 → Playwright模板
```

---

## 五、Prompt模板设计

### 测试生成Prompt模板

```markdown
# 测试代码生成指令

你是一位资深测试工程师，请为以下代码生成测试用例。

## 输入代码
```
{{source_code}}
```

## 项目上下文
- 框架：{{framework}}
- 测试框架：{{test_framework}}
- 覆盖率目标：{{coverage_target}}%

## 生成规则

### 1. 测试分类优先级
1. **核心业务逻辑**：必须覆盖
2. **边界条件**：空值、极值、异常输入
3. **错误处理**：异常捕获和恢复
4. **性能关键路径**：大数据量场景

### 2. Mock决策原则
- 外部API → Mock
- 数据库 → 测试容器
- 时间/随机 → Mock
- 内部逻辑 → 真实

### 3. 测试数据规范
```typescript
// 必须使用工厂创建测试数据
const user = UserFactory.build({ role: 'admin' });
// 禁止硬编码
// const user = { id: '123', name: 'test' }; // ❌
```

### 4. 命名规范
```typescript
// 格式：should_预期行为_when_条件
test('should_return_empty_list_when_no_data', () => {});
test('should_throw_error_when_input_invalid', () => {});
```

## 输出格式

### 测试文件
[完整测试代码]

### 覆盖率分析
- [x] 正常流程
- [x] 边界条件
- [x] 错误处理
- [ ] 性能测试（如需要请说明）
```

---

## 六、持续优化机制

### 反馈闭环流程

```
┌─────────────────────────────────────────────────────────────┐
│                    AI知识优化闭环                            │
├─────────────────────────────────────────────────────────────┤
│   ┌─────────┐    ┌─────────┐    ┌─────────┐               │
│   │ 知识库  │───→│ AI生成  │───→│ 人工审核 │               │
│   └─────────┘    └─────────┘    └─────────┘               │
│        ↑                              │                    │
│        │                              ↓                    │
│   ┌─────────┐    ┌─────────┐    ┌─────────┐               │
│   │ 知识更新│←───│ 问题记录│←───│ 执行验证 │               │
│   └─────────┘    └─────────┘    └─────────┘               │
└─────────────────────────────────────────────────────────────┘
```

### 反馈收集模板

```markdown
## AI测试输出反馈表

### 基本信息
- 任务类型：[新功能测试/Bug修复测试/重构测试]
- AI输出质量评分：[1-5分]
- 是否需要人工修正：[是/否]

### 问题记录
| 问题类型 | 具体描述 | 正确做法 |
|----------|----------|----------|
| 知识缺失 | AI不知道xxx模式 | 补充xxx模式到知识库 |
| 理解偏差 | AI误解了xxx场景 | 优化xxx的描述 |
| 输出格式 | 生成的代码格式不对 | 调整输出模板 |

### 知识库更新建议
```markdown
# 新增知识点

## xxx模式
适用场景：...
代码示例：...
注意事项：...
```
```

---

## 七、知识迁移总结

| 迁移要素 | 具体方法 | AI应用效果 |
|----------|----------|------------|
| **知识结构化** | 决策树、模式模板、概念映射 | AI可按流程决策 |
| **指令工程化** | 上下文协议、输出规范、检查清单 | AI输出格式一致 |
| **示例驱动** | 高质量代码模板、模式匹配库 | AI生成代码规范 |
| **反馈闭环** | 问题记录、知识更新、持续优化 | AI能力持续提升 |

通过这套体系，AI可以：
1. **理解**测试最佳实践背后的原理
2. **决策**何时使用何种测试策略
3. **生成**符合规范的测试代码
4. **自我改进**基于反馈优化输出
