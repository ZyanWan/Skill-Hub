# 测试数据管理与Mock策略

> **权威来源**：本文档基于 Martin Fowler 的《测试替身》系列文章、Kent C. Dodds 的《Avoid the Test User》博客、以及 TestDouble 公司的 Mock 最佳实践整理。

---

## ⚠️ AI防幻觉机制

> **AI生成Mock代码时必须严格遵守以下规则，避免产生幻觉。**

### 禁止虚构的内容

| 禁止项 | 说明 | 正确做法 |
|--------|------|----------|
| **虚构API响应** | 不得捏造不存在的API接口 | 基于实际API文档或类型定义 |
| **虚构数据结构** | 不得猜测后端数据格式 | 基于TypeScript接口或API契约 |
| **虚构Mock方法** | 不得使用不存在的Mock API | 使用 jest.fn()、vi.fn() 等标准API |
| **虚构业务规则** | 不得假设业务逻辑 | 基于实际代码或需求文档 |

### Mock幻觉典型示例

```typescript
// ❌ 幻觉：虚构不存在的API响应结构
const mockUser = {
  id: 1,
  name: 'test',
  avatarUrl: 'https://...'  // 这个字段可能不存在
};

// ❌ 幻觉：虚构不存在的Mock方法
jest.mockAllFunctions();  // 这个方法不存在

// ✅ 正确：基于实际类型定义
interface User {
  id: number;
  name: string;
  email: string;
}
const mockUser: User = {
  id: 1,
  name: 'test',
  email: 'test@example.com'
};
```

---

## 一、测试数据管理策略

### 1. AI如何生成真实、多样的测试数据

| 方法 | 说明 | 适用场景 | 工具示例 |
|------|------|----------|----------|
| **Faker库** | 生成各类伪数据（姓名、地址、邮箱等） | 需要大量随机测试数据 | `@faker-js/faker`、Python `faker` |
| **工厂模式** | 可配置的数据模板，支持变体和关联 | 需要结构化、可复用的测试数据 | `factory-bot`、`test-data-bot` |
| **合成数据** | 基于统计模型生成符合真实分布的数据 | 需要模拟真实数据分布 | `sdv`、`ydata-synthetic` |
| **数据快照** | 从生产环境脱敏后导出 | 需要真实数据特征 | 自定义ETL管道 |

### 2. 工厂模式最佳实践

```typescript
import { defineFactory } from 'test-data-bot';
import { faker } from '@faker-js/faker';

const UserFactory = defineFactory('User', {
  id: () => faker.string.uuid(),
  name: () => faker.person.fullName(),
  email: () => faker.internet.email(),
  role: () => faker.helpers.arrayElement(['admin', 'user', 'guest']),
  createdAt: () => faker.date.past()
});

// 创建变体工厂
const AdminUserFactory = UserFactory.extend({ 
  role: () => 'admin',
  permissions: () => ['read', 'write', 'delete']
});

// 使用示例
const user = UserFactory.build();
const admin = AdminUserFactory.build();
const users = UserFactory.buildList(10);
```

### 3. 关联数据工厂设计

```typescript
class OrderFactory {
  constructor(private userFactory: UserFactory) {}
  
  build(overrides = {}) {
    return {
      id: faker.string.uuid(),
      user: this.userFactory.build(),  // 关联用户
      items: [ItemFactory.build(), ItemFactory.build()],
      total: faker.number.float({ min: 10, max: 1000 }),
      status: 'pending',
      ...overrides
    };
  }
}
```

---

## 二、测试数据环境隔离策略

### 分层环境架构

```
┌─────────────────────────────────────────────────────────────┐
│  生产环境                                                    │
│  - 真实数据（脱敏后可用于测试）                               │
│  - 严格访问控制                                              │
└─────────────────────────────────────────────────────────────┘
         ↓ 数据脱敏/子集导出
┌─────────────────────────────────────────────────────────────┐
│  测试环境                                                    │
│  - 独立数据库实例                                            │
│  - 每次测试前重置状态                                        │
│  - Docker容器化部署                                          │
└─────────────────────────────────────────────────────────────┘
         ↓ 数据工厂生成
┌─────────────────────────────────────────────────────────────┐
│  开发环境                                                    │
│  - 本地SQLite/H2内存数据库                                   │
│  - 种子数据脚本                                              │
└─────────────────────────────────────────────────────────────┘
```

### 环境隔离关键原则

| 原则 | 说明 | 实现方式 |
|------|------|----------|
| **数据库隔离** | 每个测试独立数据库事务 | 测试后自动回滚 |
| **Schema版本控制** | 使用迁移脚本管理 | Flyway/Liquibase/Prisma Migrate |
| **临时容器** | CI中使用临时容器 | Testcontainers/Docker |
| **数据清理** | 测试完成后自动清理 | afterEach钩子 |

---

## 三、敏感数据处理策略

### 数据脱敏方法

| 策略 | 实现方式 | 适用场景 |
|------|----------|----------|
| **数据脱敏** | 保留格式，替换内容 | 姓名、地址、电话 |
| **令牌化** | 敏感字段替换为不可逆令牌 | 身份证、银行卡 |
| **假数据替代** | 完全使用Faker生成 | 测试环境 |
| **环境变量注入** | 密钥通过环境变量传入 | API Token、密码 |

### 脱敏规则示例

```typescript
const maskingRules = {
  name: (value: string) => value.replace(/./g, '*').replace(/^(.).*(.)$/, '$1**$2'),
  // 张三 → 张**
  
  phone: (value: string) => value.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2'),
  // 13800138000 → 138****8000
  
  email: (value: string) => value.replace(/(.{2}).*@/, '$1***@'),
  // test@example.com → te***@example.com
  
  idCard: (value: string) => value.replace(/(\d{6})\d{8}(\d{4})/, '$1********$2'),
  // 保留前6位和后4位
};
```

---

## 四、Mock策略与最佳实践

### Mock决策框架

```
当需要决定是否Mock某个依赖时：

1. 该依赖是否为外部第三方服务？
   ├─ 是 → 必须Mock
   │      理由：不稳定、有配额限制、可能收费
   └─ 否 → 继续 ↓

2. 该依赖是否涉及网络请求？
   ├─ 是 → 使用Mock Server或录制回放
   └─ 否 → 继续 ↓

3. 该依赖是否为时间/随机数？
   ├─ 是 → Mock以确保可重复性
   └─ 否 → 继续 ↓

4. 该依赖是否为数据库？
   ├─ 是 → 使用测试容器（真实依赖）
   │      理由：验证SQL、事务、约束
   └─ 否 → 继续 ↓

5. 该依赖是否为内部业务逻辑？
   ├─ 是 → 使用真实实现
   │      理由：避免Mock实现细节
   └─ 否 → 评估具体场景
```

### 依赖类型与Mock策略对照表

| 依赖类型 | 推荐策略 | 理由 | 推荐工具 |
|----------|----------|------|----------|
| **外部API（第三方服务）** | Mock | 不稳定、有配额、可能收费 | `nock`、`msw` |
| **数据库** | 真实（测试容器） | 验证SQL、事务、约束 | `testcontainers` |
| **文件系统** | 真实（临时目录） | 简单可靠 | `os.tmpdir()` |
| **时间相关** | Mock | 确保测试可重复 | `jest.useFakeTimers` |
| **随机数/UUID** | Mock/固定种子 | 确保结果可预测 | 固定种子 |
| **内部业务逻辑** | 真实 | 避免Mock实现细节 | - |
| **网络请求** | Mock Server | 记录/回放真实响应 | `msw`、`polly` |

### 测试金字塔中的Mock比例

```
        △
       /E2E\        0% Mock - 完全真实环境
      /─────\
     /集成测试\      20-30% Mock - 仅Mock外部服务
    /─────────\
   /  单元测试  \    60-70% Mock - Mock外部依赖
  /─────────────\
```

---

## 五、避免"Mock一切"的策略

### Kent C. Dodds原则

> "测试应该验证行为，而非实现细节"

### 过度Mock的信号

| 信号 | 说明 | 解决方案 |
|------|------|----------|
| **重构即失败** | 修改实现后测试大量失败 | 测试公开行为而非内部实现 |
| **测试比代码复杂** | Mock配置比被测代码还长 | 减少Mock，使用真实依赖 |
| **永远通过的测试** | 无论怎么改代码测试都通过 | 添加有效断言 |
| **无业务价值** | 测试不验证任何业务逻辑 | 重新设计测试场景 |

### 推荐测试比例

```
单元测试（含Mock）：60-70%
集成测试（真实依赖）：20-30%
E2E测试（完全真实）：10-15%
```

### Mock使用检查清单

```markdown
## ✅ 合理的Mock
- [ ] 外部第三方API
- [ ] 时间相关函数
- [ ] 随机数生成
- [ ] 发送邮件/短信

## ⚠️ 需要评估的Mock
- [ ] 内部服务API
- [ ] 数据库访问层
- [ ] 缓存层

## ❌ 不应该Mock
- [ ] 核心业务逻辑
- [ ] 数据验证逻辑
- [ ] 计算函数
- [ ] 数据转换逻辑
```

---

## 六、Mock数据与真实API同步策略

### 录制/回放模式

```typescript
import { Polly } from '@pollyjs/core';

describe('API Tests', () => {
  let polly: Polly;
  
  beforeEach(() => {
    polly = new Polly('API Recording', {
      adapters: ['fetch'],
      persister: 'fs',
      recording: process.env.RECORD_MODE ? 'record' : 'replay'
    });
  });
  
  afterEach(async () => {
    await polly.stop();
  });
  
  test('should fetch user data', async () => {
    const response = await fetch('/api/users/1');
    const user = await response.json();
    expect(user.id).toBe(1);
  });
});
```

---

## 七、AI生成测试数据时的规则

### 必须遵守

1. 使用工厂模式创建测试数据
2. 所有数据通过工厂方法生成，禁止硬编码
3. 关联数据必须通过工厂创建，确保引用完整性
4. 敏感字段必须使用脱敏值或假数据

### 推荐做法

1. 为每个实体创建基础工厂
2. 为常见场景创建变体工厂
3. 使用faker生成随机但合理的值
4. 支持覆盖默认值

### 禁止事项

- ❌ 硬编码测试数据（如 `{ id: 1, name: 'test' }`）
- ❌ 在测试中直接构造复杂对象
- ❌ 使用真实用户数据
- ❌ 硬编码敏感信息
