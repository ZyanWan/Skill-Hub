# React 测试示例

> **说明**：本文件中的示例为教学目的编写的简化示例，用于演示测试模式。
> 真实项目案例请参考 [real-world-examples.md](./real-world-examples.md)

---

## ⚠️ AI使用注意

使用这些示例作为参考时，AI必须注意：

1. **验证API存在性**：确保使用的API在当前版本的测试框架中存在
2. **适配项目结构**：根据实际项目调整导入路径和配置
3. **检查依赖版本**：不同版本的Testing Library API可能有差异

---

## 示例 1.1：展示组件测试

**输入代码：**
```jsx
function UserCard({ user, onEdit, loading }) {
  if (loading) return <div data-testid="loading">加载中...</div>;
  if (!user) return <div data-testid="empty">暂无数据</div>;

  return (
    <div className="user-card">
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      <button onClick={() => onEdit(user.id)}>编辑</button>
    </div>
  );
}
```

**输出测试：**
```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import UserCard from './UserCard';

describe('UserCard', () => {
  const mockUser = { id: 1, name: '张三', email: 'test@example.com' };
  const mockOnEdit = jest.fn();

  beforeEach(() => {
    mockOnEdit.mockClear();
  });

  describe('基础渲染', () => {
    it('should render user info correctly', () => {
      render(<UserCard user={mockUser} onEdit={mockOnEdit} />);
      expect(screen.getByText('张三')).toBeInTheDocument();
      expect(screen.getByText('test@example.com')).toBeInTheDocument();
    });
  });

  describe('条件渲染', () => {
    it('should show loading state', () => {
      render(<UserCard loading onEdit={mockOnEdit} />);
      expect(screen.getByTestId('loading')).toBeInTheDocument();
    });

    it('should show empty state when user is null', () => {
      render(<UserCard user={null} onEdit={mockOnEdit} />);
      expect(screen.getByTestId('empty')).toBeInTheDocument();
    });
  });

  describe('交互测试', () => {
    it('should call onEdit with user id when button clicked', () => {
      render(<UserCard user={mockUser} onEdit={mockOnEdit} />);
      fireEvent.click(screen.getByText('编辑'));
      expect(mockOnEdit).toHaveBeenCalledWith(1);
    });
  });
});
```

---

## 示例 1.2：表单组件测试

**输入代码：**
```jsx
function LoginForm({ onLogin, loading }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError('请输入用户名和密码');
      return;
    }
    onLogin({ username, password });
  };

  return (
    <form onSubmit={handleSubmit} data-testid="login-form">
      <input
        data-testid="username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="用户名"
      />
      <input
        data-testid="password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="密码"
      />
      {error && <span data-testid="error">{error}</span>}
      <button type="submit" disabled={loading}>
        {loading ? '登录中...' : '登录'}
      </button>
    </form>
  );
}
```

**输出测试：**
```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginForm from './LoginForm';

describe('LoginForm', () => {
  const mockOnLogin = jest.fn();

  beforeEach(() => {
    mockOnLogin.mockClear();
  });

  describe('基础渲染', () => {
    it('should render form elements', () => {
      render(<LoginForm onLogin={mockOnLogin} />);
      expect(screen.getByTestId('login-form')).toBeInTheDocument();
      expect(screen.getByTestId('username')).toBeInTheDocument();
      expect(screen.getByTestId('password')).toBeInTheDocument();
    });
  });

  describe('表单验证', () => {
    it('should show error when fields are empty', async () => {
      render(<LoginForm onLogin={mockOnLogin} />);
      await userEvent.click(screen.getByRole('button'));
      expect(screen.getByTestId('error')).toHaveTextContent('请输入用户名和密码');
    });

    it('should not call onLogin with empty fields', async () => {
      render(<LoginForm onLogin={mockOnLogin} />);
      await userEvent.click(screen.getByRole('button'));
      expect(mockOnLogin).not.toHaveBeenCalled();
    });
  });

  describe('表单提交', () => {
    it('should call onLogin with credentials', async () => {
      render(<LoginForm onLogin={mockOnLogin} />);
      await userEvent.type(screen.getByTestId('username'), 'testuser');
      await userEvent.type(screen.getByTestId('password'), 'password123');
      await userEvent.click(screen.getByRole('button'));
      expect(mockOnLogin).toHaveBeenCalledWith({
        username: 'testuser',
        password: 'password123'
      });
    });
  });
});
```

---

## 示例 1.3：异步组件测试

**输入代码：**
```jsx
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUser(userId)
      .then(setUser)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [userId]);

  if (loading) return <div data-testid="loading">加载中...</div>;
  if (error) return <div data-testid="error">{error.message}</div>;
  return <div data-testid="profile">{user?.name}</div>;
}
```

**输出测试：**
```javascript
import { render, screen, waitFor } from '@testing-library/react';
import UserProfile from './UserProfile';

jest.mock('../api', () => ({
  fetchUser: jest.fn()
}));

import { fetchUser } from '../api';

describe('UserProfile', () => {
  const mockUser = { id: 1, name: '张三' };

  beforeEach(() => {
    fetchUser.mockClear();
  });

  describe('异步加载', () => {
    it('should show loading state initially', () => {
      fetchUser.mockImplementation(() => new Promise(() => {}));
      render(<UserProfile userId={1} />);
      expect(screen.getByTestId('loading')).toBeInTheDocument();
    });

    it('should display user data after loading', async () => {
      fetchUser.mockResolvedValue(mockUser);
      render(<UserProfile userId={1} />);

      await waitFor(() => {
        expect(screen.getByTestId('profile')).toBeInTheDocument();
        expect(screen.getByText('张三')).toBeInTheDocument();
      });
    });
  });

  describe('错误处理', () => {
    it('should display error message on fetch failure', async () => {
      fetchUser.mockRejectedValue(new Error('网络错误'));
      render(<UserProfile userId={1} />);

      await waitFor(() => {
        expect(screen.getByTestId('error')).toBeInTheDocument();
        expect(screen.getByText('网络错误')).toBeInTheDocument();
      });
    });
  });
});
```
