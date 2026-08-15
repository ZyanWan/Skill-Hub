# 特定场景测试指南

> 针对常见复杂场景的测试策略和最佳实践。

> **权威来源**：本文档基于 Testing Library 官方文档、Playwright 官方最佳实践、以及业界成熟项目的测试策略整理。

---

## ⚠️ AI防幻觉提醒

> **AI在参考这些场景时，必须注意：**

1. **不要虚构业务逻辑**：测试场景必须基于实际代码需求
2. **验证API存在性**：WebSocket Mock、权限库等API需要确认版本兼容
3. **适配项目架构**：根据实际项目调整测试策略

---

## 一、复杂表单测试（多步骤、条件分支）

### 1. 测试策略

```
┌─────────────────────────────────────────────────────────────┐
│                    多步骤表单测试策略                         │
├─────────────────────────────────────────────────────────────┤
│  1. 状态机测试 - 验证步骤转换                                │
│  2. 每步骤独立测试 - 验证单步骤功能                          │
│  3. 条件分支测试 - 验证不同路径                              │
│  4. 完整流程E2E - 验证端到端体验                             │
│  5. 边界情况 - 草稿保存、中断恢复                            │
└─────────────────────────────────────────────────────────────┘
```

### 2. 状态机测试

```typescript
const formStates = {
  step1: { next: 'step2', back: null, cancel: 'cancelled' },
  step2: { next: 'step3', back: 'step1', cancel: 'cancelled' },
  step3: { next: 'submitted', back: 'step2', cancel: 'cancelled' },
  submitted: { final: true },
  cancelled: { final: true }
};

describe('多步骤表单状态机', () => {
  test.each([
    ['step1', 'next', 'step2'],
    ['step2', 'back', 'step1'],
    ['step2', 'cancel', 'cancelled']
  ])('从 %s 执行 %s 应到达 %s', (from, action, expected) => {
    const result = transition(from, action);
    expect(result).toBe(expected);
  });
});
```

### 3. 完整测试示例

```typescript
describe('多步骤注册表单', () => {
  describe('步骤1：基本信息', () => {
    test('应该验证必填字段', async () => {
      render(<RegistrationForm />);
      await userEvent.click(screen.getByText('下一步'));
      
      expect(screen.getByText('请输入姓名')).toBeInTheDocument();
      expect(screen.getByText('请输入邮箱')).toBeInTheDocument();
    });
  });
  
  describe('条件分支：企业用户', () => {
    test('企业用户应显示额外字段', async () => {
      render(<RegistrationForm />);
      await userEvent.selectOptions(
        screen.getByLabelText('用户类型'), 
        'enterprise'
      );
      
      expect(screen.getByLabelText('公司名称')).toBeVisible();
    });
  });
  
  test('完整注册流程', async () => {
    render(<RegistrationForm />);
    
    // 步骤1
    await userEvent.type(screen.getByLabelText('姓名'), '张三');
    await userEvent.type(screen.getByLabelText('邮箱'), 'test@example.com');
    await userEvent.click(screen.getByText('下一步'));
    
    // 步骤2
    await userEvent.type(screen.getByLabelText('密码'), 'Password123!');
    await userEvent.type(screen.getByLabelText('确认密码'), 'Password123!');
    await userEvent.click(screen.getByText('下一步'));
    
    // 步骤3
    await userEvent.click(screen.getByLabelText('同意条款'));
    await userEvent.click(screen.getByText('提交'));
    
    await waitFor(() => {
      expect(screen.getByText('注册成功')).toBeInTheDocument();
    });
  });
});
```

---

## 二、权限控制（RBAC）测试

### 1. RBAC测试矩阵

```typescript
const permissions = {
  admin: ['read', 'write', 'delete', 'manage_users'],
  editor: ['read', 'write'],
  viewer: ['read']
};

describe('RBAC权限矩阵', () => {
  const roles = ['admin', 'editor', 'viewer'] as const;
  const actions = ['read', 'write', 'delete', 'manage_users'] as const;
  
  const testMatrix = roles.flatMap(role =>
    actions.map(action => ({
      role,
      action,
      expected: permissions[role].includes(action)
    }))
  );

  test.each(testMatrix)('$role 角色 $action 权限应为 $expected', 
    async ({ role, action, expected }) => {
      mockUser({ role });
      const result = await attemptAction(action);
      expect(result.success).toBe(expected);
    }
  );
});
```

### 2. 数据权限测试

```typescript
describe('数据权限隔离', () => {
  test('用户只能访问本部门数据', async () => {
    const user = mockUser({ department: 'IT', role: 'editor' });
    const accessibleData = await fetchAccessibleData(user);
    
    accessibleData.forEach(item => {
      expect(item.department).toBe('IT');
    });
  });
  
  test('管理员可以访问所有部门数据', async () => {
    const admin = mockUser({ department: 'IT', role: 'admin' });
    const accessibleData = await fetchAccessibleData(admin);
    
    const departments = new Set(accessibleData.map(item => item.department));
    expect(departments.size).toBeGreaterThan(1);
  });
});
```

### 3. 权限边界测试

```typescript
describe('权限边界测试', () => {
  test('未登录用户应重定向到登录页', async () => {
    mockUser(null);
    render(<ProtectedPage />);
    
    expect(window.location.pathname).toBe('/login');
  });
  
  test('权限不足应显示403页面', async () => {
    mockUser({ role: 'viewer' });
    render(<AdminPage />);
    
    expect(screen.getByText('无权访问')).toBeInTheDocument();
  });
});
```

---

## 三、国际化/多语言测试

### 1. 测试清单

```typescript
describe('国际化测试', () => {
  const languages = ['zh-CN', 'en-US', 'ja-JP', 'ko-KR'];
  
  test.each(languages)('%s 语言下所有文本正确显示', async (lang) => {
    i18n.changeLanguage(lang);
    render(<App />);
    
    expect(screen.queryByText(/欢迎|Welcome|ようこそ|환영/)).toBeInTheDocument();
    expect(screen.queryByText(/{{.*}}/)).not.toBeInTheDocument();
  });

  test('阿拉伯语RTL布局', async () => {
    i18n.changeLanguage('ar');
    render(<App />);
    
    expect(document.documentElement.dir).toBe('rtl');
  });

  test('日期格式本地化', () => {
    const date = new Date('2024-01-15');
    
    expect(formatDate(date, 'zh-CN')).toBe('2024年1月15日');
    expect(formatDate(date, 'en-US')).toBe('January 15, 2024');
  });

  test('货币格式本地化', () => {
    expect(formatCurrency(1234.56, 'zh-CN')).toBe('¥1,234.56');
    expect(formatCurrency(1234.56, 'en-US')).toBe('$1,234.56');
  });
});
```

### 2. 翻译完整性检查

```typescript
describe('翻译完整性', () => {
  const baseLang = 'en-US';
  const targetLangs = ['zh-CN', 'ja-JP', 'ko-KR'];
  
  test.each(targetLangs)('%s 翻译完整性检查', (lang) => {
    const baseKeys = Object.keys(i18n.getResourceBundle(baseLang, 'translation'));
    const targetKeys = Object.keys(i18n.getResourceBundle(lang, 'translation'));
    
    const missingKeys = baseKeys.filter(key => !targetKeys.includes(key));
    expect(missingKeys).toHaveLength(0);
  });
});
```

---

## 四、WebSocket/实时通信测试

### 1. 测试框架配置

```typescript
import { Server } from 'mock-socket';

describe('WebSocket测试', () => {
  let mockServer: Server;
  
  beforeEach(() => {
    mockServer = new Server('ws://localhost:8080');
  });
  
  afterEach(() => {
    mockServer.stop();
  });

  test('WebSocket连接成功', async () => {
    render(<ChatApp />);
    
    await waitFor(() => {
      expect(screen.getByText('已连接')).toBeInTheDocument();
    });
  });

  test('接收服务器消息', async () => {
    render(<ChatApp />);
    
    mockServer.emit('message', {
      user: 'Alice',
      text: '你好！'
    });
    
    await waitFor(() => {
      expect(screen.getByText('你好！')).toBeInTheDocument();
    });
  });

  test('断线自动重连', async () => {
    render(<ChatApp />);
    
    await waitFor(() => {
      expect(screen.getByText('已连接')).toBeInTheDocument();
    });
    
    mockServer.close();
    
    await waitFor(() => {
      expect(screen.getByText('连接断开，正在重连...')).toBeInTheDocument();
    });
  });
});
```

### 2. WebSocket测试检查清单

```markdown
## 必须测试
- [ ] 连接建立成功
- [ ] 连接失败处理
- [ ] 消息发送
- [ ] 消息接收
- [ ] 断线重连

## 应该测试
- [ ] 高频消息处理
- [ ] 消息顺序保证
- [ ] 心跳机制
- [ ] 超时处理

## 边界测试
- [ ] 空消息处理
- [ ] 大消息处理
- [ ] 无效消息格式
- [ ] 网络切换（WiFi→4G）
```
