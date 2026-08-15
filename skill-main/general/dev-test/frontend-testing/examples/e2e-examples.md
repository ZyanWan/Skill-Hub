# E2E 测试示例

> **说明**：本文件中的示例为教学目的编写的简化示例，用于演示测试模式。
> 真实项目案例请参考 [real-world-examples.md](./real-world-examples.md)

---

## ⚠️ AI使用注意

使用这些示例作为参考时，AI必须注意：

1. **验证API存在性**：Playwright 和 Cypress 的API更新频繁，请查阅官方文档确认
2. **选择器稳定性**：优先使用 `getByRole`、`getByTestId` 等稳定选择器
3. **版本差异**：Playwright 1.40+ 和 Cypress 13+ 的API可能有变化

---

## 示例 4.1：Playwright 登录流程测试

**输入代码：**
```jsx
// 登录页面
function LoginPage() {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  
  return (
    <form data-testid="login-form">
      <input 
        data-testid="username"
        placeholder="用户名"
        onChange={(e) => setCredentials({...credentials, username: e.target.value})}
      />
      <input 
        data-testid="password"
        type="password"
        placeholder="密码"
        onChange={(e) => setCredentials({...credentials, password: e.target.value})}
      />
      <button type="submit">登录</button>
    </form>
  );
}
```

**输出测试：**
```javascript
import { test, expect } from '@playwright/test';

test.describe('登录流程', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  test('应该成功登录', async ({ page }) => {
    await page.getByTestId('username').fill('testuser');
    await page.getByTestId('password').fill('password123');
    await page.getByRole('button', { name: '登录' }).click();
    
    await expect(page).toHaveURL('/dashboard');
    await expect(page.getByText('欢迎回来')).toBeVisible();
  });

  test('应该显示错误提示', async ({ page }) => {
    await page.getByTestId('username').fill('wronguser');
    await page.getByTestId('password').fill('wrongpass');
    await page.getByRole('button', { name: '登录' }).click();
    
    await expect(page.getByText('用户名或密码错误')).toBeVisible();
  });

  test('应该验证必填字段', async ({ page }) => {
    await page.getByRole('button', { name: '登录' }).click();
    
    await expect(page.getByText('请输入用户名')).toBeVisible();
    await expect(page.getByText('请输入密码')).toBeVisible();
  });
});
```

---

## 示例 4.2：Playwright API Mock 测试

**输出测试：**
```javascript
import { test, expect } from '@playwright/test';

test.describe('用户列表页面', () => {
  test.beforeEach(async ({ page }) => {
    await page.route('**/api/users', async route => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          { id: 1, name: '张三', email: 'zhangsan@example.com' },
          { id: 2, name: '李四', email: 'lisi@example.com' }
        ])
      });
    });
    
    await page.goto('/users');
  });

  test('应该显示用户列表', async ({ page }) => {
    await expect(page.getByText('张三')).toBeVisible();
    await expect(page.getByText('李四')).toBeVisible();
  });

  test('应该显示用户邮箱', async ({ page }) => {
    await expect(page.getByText('zhangsan@example.com')).toBeVisible();
  });
});
```

---

## 示例 4.3：Playwright 多浏览器测试

**输出测试：**
```javascript
import { test, expect } from '@playwright/test';

test.describe('响应式布局测试', () => {
  const viewports = [
    { name: 'mobile', width: 375, height: 667 },
    { name: 'tablet', width: 768, height: 1024 },
    { name: 'desktop', width: 1280, height: 720 }
  ];

  for (const viewport of viewports) {
    test(`${viewport.name} 视图 - 应该显示正确的布局`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('/');
      
      if (viewport.name === 'mobile') {
        await expect(page.getByRole('button', { name: '菜单' })).toBeVisible();
        await expect(page.getByText('侧边栏')).not.toBeVisible();
      } else {
        await expect(page.getByText('侧边栏')).toBeVisible();
      }
    });
  }
});
```

---

## 示例 4.4：Cypress 登录流程测试

**输出测试：**
```javascript
describe('登录流程', () => {
  beforeEach(() => {
    cy.visit('/login');
  });

  it('应该成功登录', () => {
    cy.get('[data-testid="username"]').type('testuser');
    cy.get('[data-testid="password"]').type('password123');
    cy.get('button[type="submit"]').click();
    
    cy.url().should('include', '/dashboard');
    cy.contains('欢迎回来').should('be.visible');
  });

  it('应该显示错误提示', () => {
    cy.get('[data-testid="username"]').type('wronguser');
    cy.get('[data-testid="password"]').type('wrongpass');
    cy.get('button[type="submit"]').click();
    
    cy.contains('用户名或密码错误').should('be.visible');
  });

  it('应该验证必填字段', () => {
    cy.get('button[type="submit"]').click();
    
    cy.contains('请输入用户名').should('be.visible');
    cy.contains('请输入密码').should('be.visible');
  });
});
```

---

## 示例 4.5：Cypress API Mock 测试

**输出测试：**
```javascript
describe('用户列表页面', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/api/users', {
      statusCode: 200,
      body: [
        { id: 1, name: '张三', email: 'zhangsan@example.com' },
        { id: 2, name: '李四', email: 'lisi@example.com' }
      ]
    }).as('getUsers');
    
    cy.visit('/users');
    cy.wait('@getUsers');
  });

  it('应该显示用户列表', () => {
    cy.contains('张三').should('be.visible');
    cy.contains('李四').should('be.visible');
  });

  it('应该显示用户邮箱', () => {
    cy.contains('zhangsan@example.com').should('be.visible');
  });
});
```

---

## 示例 4.6：Playwright 复杂交互测试

**输出测试：**
```javascript
import { test, expect } from '@playwright/test';

test.describe('购物车流程', () => {
  test('应该完成完整的购物流程', async ({ page }) => {
    await page.goto('/products');
    
    // 添加第一个商品到购物车
    await page.locator('.product').first().hover();
    await page.locator('.product').first().getByRole('button', { name: '加入购物车' }).click();
    
    // 验证购物车数量
    await expect(page.locator('.cart-count')).toHaveText('1');
    
    // 继续购物
    await page.getByRole('button', { name: '继续购物' }).click();
    
    // 添加第二个商品
    await page.locator('.product').nth(1).getByRole('button', { name: '加入购物车' }).click();
    await expect(page.locator('.cart-count')).toHaveText('2');
    
    // 查看购物车
    await page.getByRole('button', { name: '查看购物车' }).click();
    await expect(page).toHaveURL('/cart');
    
    // 验证商品数量
    await expect(page.locator('.cart-item')).toHaveCount(2);
    
    // 结账
    await page.getByRole('button', { name: '结账' }).click();
    await expect(page).toHaveURL('/checkout');
  });
});
```

---

## 示例 4.7：Playwright 键盘导航测试

**输出测试：**
```javascript
import { test, expect } from '@playwright/test';

test.describe('键盘导航测试', () => {
  test('应该支持 Tab 键导航', async ({ page }) => {
    await page.goto('/form');
    
    const username = page.getByLabel('用户名');
    const password = page.getByLabel('密码');
    const submit = page.getByRole('button', { name: '提交' });
    
    await username.focus();
    await expect(username).toBeFocused();
    
    await page.keyboard.press('Tab');
    await expect(password).toBeFocused();
    
    await page.keyboard.press('Tab');
    await expect(submit).toBeFocused();
  });

  test('应该支持 Enter 键提交', async ({ page }) => {
    await page.goto('/form');
    
    await page.getByLabel('用户名').fill('testuser');
    await page.getByLabel('密码').fill('password');
    await page.keyboard.press('Enter');
    
    await expect(page).toHaveURL('/success');
  });
});
```
