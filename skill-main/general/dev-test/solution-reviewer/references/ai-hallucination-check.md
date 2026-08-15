# AI 幻觉检测指南

本文档针对本技能的五大审查场景，提供场景化的 AI 幻觉检测方法。

---

## 目录

1. [什么是 AI 幻觉](#什么是-ai-幻觉)
2. [通用幻觉类型](#通用幻觉类型)
3. [场景化检测方法](#场景化检测方法)
   - [Bug 修复场景](#场景一bug-修复)
   - [新功能场景](#场景二新功能)
   - [接口设计场景](#场景三接口设计)
   - [数据库设计场景](#场景四数据库设计)
   - [架构设计场景](#场景五架构设计)
4. [审查报告标注方式](#审查报告标注方式)
5. [常见幻觉案例库](#常见幻觉案例库)

---

## 什么是 AI 幻觉

AI 幻觉是指 AI 生成的技术方案中包含虚假、错误或无法验证的内容。由于本技能默认假设审查对象来自 AI 生成，幻觉检测是审查流程的关键环节。

---

## 通用幻觉类型

| 幻觉类型 | 表现 | 危害等级 | 典型案例 |
|----------|------|----------|----------|
| **虚构 API** | 编造不存在的函数/方法 | 严重 | 调用 `user.getName()` 但实际是 `user.username` |
| **错误参数** | 给出错误的配置项名称 | 严重 | `maxConnection` 实际应为 `maxConnections` |
| **伪造依赖** | 编造不存在的包/库 | 严重 | 引用 `react-form-validator` 但 npm 上不存在 |
| **过时信息** | 引用已废弃的 API | 一般 | 使用 `componentWillMount`（React 已废弃） |
| **版本错配** | API 签名与实际版本不符 | 严重 | v2.0 的 API 用法套用到 v3.0 项目 |
| **虚构文件** | 引用不存在的文件路径 | 一般 | 引用 `src/utils/helper.js` 但文件不存在 |
| **错误返回值** | 臆测接口返回字段 | 严重 | 声称返回 `{ id }` 实际返回 `{ userId }` |

---

## 场景化检测方法

### 场景一：Bug 修复

**幻觉高发点**：根因分析、影响面评估、修复代码

#### 检测清单

| 检测项 | 验证方法 | 工具 |
|--------|----------|------|
| 报错文件路径是否存在 | Glob/Ls 验证 | Glob, LS |
| 报错函数/方法是否存在 | Grep 搜索 | Grep |
| 错误堆栈中的行号是否准确 | Read 对应文件验证 | Read |
| 修复代码中的 API 是否正确 | 源码交叉验证 | Grep + Read |
| 影响面评估中的调用方是否完整 | Grep 搜索调用点 | Grep |

#### 典型幻觉

**幻觉 1：虚构报错位置**

```markdown
方案声称：
错误发生在 src/utils/validator.js:45

验证操作：
1. Read src/utils/validator.js
2. 发现文件只有 30 行，不存在第 45 行
3. 结论：报错位置虚构
```

**幻觉 2：错误根因分析**

```markdown
方案声称：
报错是因为 user.id 为 undefined

验证操作：
1. Grep "user.id" 找到所有使用点
2. Read 相关文件，发现 user 对象结构为 { userId, userName }
3. 结论：根因分析错误，应该是 user.userId
```

**幻觉 3：遗漏影响面**

```markdown
方案声称：
修改 formatDate 函数只影响当前文件

验证操作：
1. Grep "formatDate" --type js
2. 发现 15 个文件调用了该函数
3. 结论：影响面评估严重遗漏
```

---

### 场景二：新功能

**幻觉高发点**：技术设计、依赖引入、接口调用

#### 检测清单

| 检测项 | 验证方法 | 工具 |
|--------|----------|------|
| 新引入的依赖是否真实存在 | 检查依赖文件 + npm/pypi | Read, RunCommand |
| 调用的现有接口是否存在 | Grep 搜索接口定义 | Grep |
| 接口返回字段是否准确 | Read 接口实现代码 | Read |
| 配置项名称是否正确 | 搜索配置文件 | Grep, Glob |
| 现有组件/模块是否存在 | Glob 搜索文件 | Glob |

#### 典型幻觉

**幻觉 1：伪造依赖包**

```markdown
方案声称：
npm install react-form-validator

验证操作：
1. Read package.json → 未找到该依赖
2. npm view react-form-validator → 404 Not Found
3. 结论：依赖包不存在
```

**幻觉 2：虚构现有接口**

```markdown
方案声称：
调用现有接口 POST /api/v2/users

验证操作：
1. Grep "/api/v2/users" → 未找到
2. Grep "/api/users" → 找到定义
3. 结论：接口版本虚构，只有 v1 版本
```

**幻觉 3：错误返回值结构**

```markdown
方案声称：
登录接口返回 { token, userId, userName }

验证操作：
1. Grep "login" 找到接口定义
2. Read 接口实现代码
3. 发现实际返回 { accessToken, user: { id, name } }
4. 结论：返回结构错误
```

---

### 场景三：接口设计

**幻觉高发点**：参数校验、权限校验、返回格式

#### 检测清单

| 检测项 | 验证方法 | 工具 |
|--------|----------|------|
| 参考的现有接口是否存在 | Grep 搜索路由定义 | Grep |
| 权限校验中间件是否存在 | Grep 搜索中间件 | Grep |
| 返回码定义是否准确 | Read 统一返回码文件 | Read |
| 参数校验库用法是否正确 | Read 校验库文档/示例 | Read |
| 数据库操作方法是否存在 | Grep 搜索 Model/DAO | Grep |

#### 典型幻觉

**幻觉 1：虚构权限中间件**

```markdown
方案声称：
使用 @auth('admin') 装饰器进行权限校验

验证操作：
1. Grep "@auth" → 未找到
2. Grep "middleware" 找到权限校验实现
3. 发现项目使用 checkPermission() 函数而非装饰器
4. 结论：权限校验方式虚构
```

**幻觉 2：错误返回码**

```markdown
方案声称：
返回 { code: 20001, message: "参数错误" }

验证操作：
1. Read src/constants/errorCode.js
2. 发现 20001 定义为 "用户不存在"，参数错误应为 40001
3. 结论：返回码错误
```

**幻觉 3：虚构数据库方法**

```markdown
方案声称：
使用 User.findByEmail() 查询用户

验证操作：
1. Grep "findByEmail" → 未找到
2. Read models/User.js
3. 发现只有 findOne({ email }) 方法
4. 结论：数据库方法虚构
```

---

### 场景四：数据库设计

**幻觉高发点**：字段类型、索引设计、SQL 语法

#### 检测清单

| 检测项 | 验证方法 | 工具 |
|--------|----------|------|
| 现有表结构是否准确 | Read 现有表定义/Model | Read |
| 字段命名是否符合现有规范 | Grep 搜索现有表字段 | Grep |
| 索引命名是否符合规范 | Grep 搜索现有索引 | Grep |
| SQL 语法是否正确 | 对照数据库版本验证 | - |
| 外键关联的表是否存在 | Grep 搜索表定义 | Grep |

#### 典型幻觉

**幻觉 1：错误字段类型**

```markdown
方案声称：
金额字段使用 FLOAT(10,2)

验证操作：
1. Grep "DECIMAL" 找到现有金额字段定义
2. 发现项目规范要求金额使用 DECIMAL(10,2)
3. 结论：字段类型不符合项目规范
```

**幻觉 2：虚构关联表**

```markdown
方案声称：
外键关联 user_order 表

验证操作：
1. Grep "user_order" → 未找到
2. Grep "CREATE TABLE" 列出所有表
3. 发现只有 orders 表，没有 user_order 表
4. 结论：关联表虚构
```

**幻觉 3：错误索引语法**

```markdown
方案声称：
CREATE INDEX idx_user ON users(name);

验证操作：
1. Read 现有索引定义
2. 发现项目使用 KEY idx_user (name) 语法（MySQL）
3. 结论：索引语法与项目风格不一致
```

---

### 场景五：架构设计

**幻觉高发点**：技术选型、性能指标、依赖服务

#### 检测清单

| 检测项 | 验证方法 | 工具 |
|--------|----------|------|
| 现有技术栈是否准确 | Read 配置文件/依赖文件 | Read |
| 现有服务地址是否正确 | Read 配置文件 | Read |
| 性能指标是否合理 | 对照现有监控数据 | - |
| 技术选型依赖是否存在 | npm/pypi/maven 验证 | RunCommand |
| 现有架构文档是否准确 | Read 架构文档 | Read |

#### 典型幻觉

**幻觉 1：虚构现有服务**

```markdown
方案声称：
现有 Redis 服务地址为 redis://localhost:6379

验证操作：
1. Read docker-compose.yml
2. Read .env
3. 发现 Redis 地址为 redis://redis-cluster:6380
4. 结论：服务地址错误
```

**幻觉 2：错误技术栈版本**

```markdown
方案声称：
项目使用 Spring Boot 3.0

验证操作：
1. Read pom.xml
2. 发现版本为 2.7.x
3. 结论：技术栈版本错误
```

**幻觉 3：虚构性能指标**

```markdown
方案声称：
当前系统 QPS 为 5000

验证操作：
1. Read 监控配置/日志
2. 发现实际 QPS 为 500
3. 结论：性能指标虚构
```

---

## 审查报告标注方式

在审查报告的「源码分析摘要」后增加「AI 幻觉检测结果」专节：

```markdown
## AI 幻觉检测结果

### ✅ 已验证项（无问题）
| 方案内容 | 验证方式 | 验证结果 |
|----------|----------|----------|
| userService.getUserInfo() | Grep + Read | 存在，签名一致 |
| bcrypt 加密 | package.json | 已安装 v5.1.0 |
| JWT 认证 | src/middleware/auth.js | 实现正确 |

### ⚠️ 存疑项（需人工确认）
| 方案内容 | 疑点 | 建议操作 |
|----------|------|----------|
| redis.lock() 方法 | 未在源码找到 | 确认是否使用 ioredis 或 redis-lock |
| maxConnections=100 | 配置项未找到 | 确认配置文件位置或是否需要新增 |
| sendEmail() 函数 | 未找到定义 | 确认是否需要新建邮件服务模块 |

### ❌ 幻觉项（已证实错误）
| 方案内容 | 实际情况 | 影响评估 | 修复建议 |
|----------|----------|----------|----------|
| user.id 字段 | 实际是 user.userId | 代码报错 | 修改为 userId |
| moment.js 格式化 | 项目使用 dayjs | 引入冗余依赖 | 改用 dayjs.format() |
| /api/v2/users 接口 | 只有 /api/v1/users | 接口404 | 使用 v1 或新建 v2 |
```

---

## 常见幻觉案例库

### 案例 1：Bug 修复 - 虚构报错位置

**方案描述**：
```markdown
错误发生在 src/services/order.js:128
修复：修改 calculateTotal 函数
```

**验证过程**：
```markdown
Step 1: Read src/services/order.js
Step 2: 文件只有 100 行，不存在第 128 行
Step 3: Grep "calculateTotal" → 找到在 src/utils/calculator.js:45
Step 4: 结论：报错位置虚构，修复位置错误
```

---

### 案例 2：新功能 - 错误接口返回值

**方案描述**：
```javascript
const res = await api.getUser();
// res.data = { id, name, avatar }
this.setState({ userId: res.data.id });
```

**验证过程**：
```markdown
Step 1: Grep "getUser" 找到接口定义
Step 2: Read src/api/user.js
Step 3: 实际返回 { data: { userId, userName, avatarUrl } }
Step 4: 结论：返回字段错误（id→userId, name→userName, avatar→avatarUrl）
```

---

### 案例 3：接口设计 - 虚构权限校验

**方案描述**：
```javascript
// 使用项目现有的 @RequireAuth 装饰器
@RequireAuth('admin')
async deleteUser(ctx) { ... }
```

**验证过程**：
```markdown
Step 1: Grep "@RequireAuth" → 未找到
Step 2: Grep "auth" 找到权限实现
Step 3: 发现项目使用中间件 authMiddleware.checkRole('admin')
Step 4: 结论：权限校验方式虚构
```

---

### 案例 4：数据库设计 - 错误字段类型

**方案描述**：
```sql
CREATE TABLE orders (
  id INT PRIMARY KEY,
  amount FLOAT(10,2),
  status VARCHAR(20)
);
```

**验证过程**：
```markdown
Step 1: Grep "amount" 找到现有金额字段
Step 2: 发现现有表使用 DECIMAL(10,2)
Step 3: Grep "status" 发现现有状态字段使用 TINYINT
Step 4: 结论：字段类型不符合项目规范
```

---

### 案例 5：架构设计 - 虚构服务配置

**方案描述**：
```yaml
# 连接现有 Redis 服务
redis:
  host: localhost
  port: 6379
```

**验证过程**：
```markdown
Step 1: Read docker-compose.yml
Step 2: 发现 Redis 服务名为 redis-cache
Step 3: Read .env → REDIS_URL=redis://redis-cache:6380
Step 4: 结论：服务地址和端口都错误
```

---

## 快速检测口诀

```
【Bug 修复】
报错位置要验证，函数签名要对齐
影响范围要搜索，修复代码要核实

【新功能】
依赖包要查存在，接口调用要验证
返回字段要对照，配置项要确认

【接口设计】
权限校验要核实，返回码要对照
数据库方法要搜索，参数校验要验证

【数据库设计】
字段类型要规范，索引语法要统一
关联表要存在，命名风格要一致

【架构设计】
技术栈要核实，服务地址要确认
性能指标要合理，依赖版本要匹配
```

---

## 验证优先级

| 优先级 | 场景 | 验证内容 | 原因 |
|--------|------|----------|------|
| P0 | Bug 修复 | 修复代码中的 API | 错误会导致修复无效 |
| P0 | 新功能 | 核心接口调用 | 错误会导致功能失效 |
| P0 | 接口设计 | 权限校验逻辑 | 错误会导致安全漏洞 |
| P0 | 数据库设计 | 字段类型/约束 | 错误会导致数据问题 |
| P0 | 架构设计 | 核心服务配置 | 错误会导致系统故障 |
| P1 | Bug 修复 | 影响面评估 | 遗漏会导致回归问题 |
| P1 | 新功能 | 新引入依赖 | 错误会导致安装失败 |
| P1 | 接口设计 | 返回码定义 | 错误会导致前端处理异常 |
| P2 | 数据库设计 | 索引命名规范 | 错误影响可维护性 |
| P2 | 架构设计 | 性能指标预估 | 错误影响容量规划 |
