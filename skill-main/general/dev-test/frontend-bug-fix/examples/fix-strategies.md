# 修复策略示例

本文档展示常见 Bug 类型的修复策略代码示例，供参考。

---

## 类型1：空值/未定义错误

### 问题模式
```javascript
// 错误：Cannot read property 'x' of undefined
const name = user.profile.name;
```

### 修复策略

**策略1：可选链操作符**
```javascript
const name = user?.profile?.name;
```

**策略2：空值合并**
```javascript
const name = user?.profile?.name ?? '默认名称';
```

**策略3：防御性检查**
```javascript
const name = user && user.profile ? user.profile.name : '默认名称';
```

---

## 类型2：类型错误

### 问题模式
```javascript
// 错误：x is not a function
obj.method();
```

### 修复策略

**策略1：类型检查**
```javascript
if (typeof obj.method === 'function') {
  obj.method();
}
```

**策略2：可选调用**
```javascript
obj.method?.();
```

**策略3：默认方法**
```javascript
const method = obj.method || (() => {});
method.call(obj);
```

---

## 类型3：异步时序问题

### 问题模式
```javascript
// 错误：状态在组件卸载后更新
useEffect(() => {
  fetchData().then(data => {
    setState(data); // 组件可能已卸载
  });
}, []);
```

### 修复策略

**策略1：清理函数**
```javascript
useEffect(() => {
  let isMounted = true;
  
  fetchData().then(data => {
    if (isMounted) {
      setState(data);
    }
  });
  
  return () => {
    isMounted = false;
  };
}, []);
```

**策略2：AbortController**
```javascript
useEffect(() => {
  const controller = new AbortController();
  
  fetchData({ signal: controller.signal })
    .then(data => setState(data))
    .catch(err => {
      if (err.name !== 'AbortError') {
        console.error(err);
      }
    });
  
  return () => controller.abort();
}, []);
```

---

## 类型4：状态更新问题

### 问题模式
```javascript
// 错误：状态更新但 UI 不刷新
const [items, setItems] = useState([]);
items.push(newItem);
```

### 修复策略

**策略1：不可变更新**
```javascript
setItems([...items, newItem]);
```

**策略2：函数式更新**
```javascript
setItems(prev => [...prev, newItem]);
```

**策略3：对象更新**
```javascript
setState(prev => ({
  ...prev,
  nested: {
    ...prev.nested,
    value: newValue
  }
}));
```

---

## 类型5：事件处理问题

### 问题模式
```javascript
// 错误：事件处理函数 this 绑定丢失
class Component {
  handleClick() {
    this.setState({ count: this.state.count + 1 });
  }
}
```

### 修复策略

**策略1：箭头函数**
```javascript
class Component {
  handleClick = () => {
    this.setState({ count: this.state.count + 1 });
  }
}
```

**策略2：构造函数绑定**
```javascript
class Component {
  constructor() {
    this.handleClick = this.handleClick.bind(this);
  }
  
  handleClick() {
    this.setState({ count: this.state.count + 1 });
  }
}
```

**策略3：内联箭头函数（简单场景）**
```jsx
<button onClick={() => this.handleClick()}>点击</button>
```

---

## 类型6：跨域问题

### 问题模式
```
错误：Access to fetch at 'xxx' from origin 'yyy' has been blocked by CORS policy
```

### 修复策略

**策略1：代理配置（开发环境）**
```javascript
// vite.config.js
export default {
  server: {
    proxy: {
      '/api': {
        target: 'http://backend-server.com',
        changeOrigin: true
      }
    }
  }
}
```

**策略2：后端配置 CORS**
```javascript
// Node.js Express 示例
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});
```

---

## 类型7：内存泄漏

### 问题模式
```javascript
// 错误：定时器未清理
useEffect(() => {
  setInterval(() => {
    updateData();
  }, 1000);
}, []);
```

### 修复策略

**策略1：清理定时器**
```javascript
useEffect(() => {
  const timer = setInterval(() => {
    updateData();
  }, 1000);
  
  return () => clearInterval(timer);
}, []);
```

**策略2：清理事件监听**
```javascript
useEffect(() => {
  const handleResize = () => {
    setWidth(window.innerWidth);
  };
  
  window.addEventListener('resize', handleResize);
  
  return () => {
    window.removeEventListener('resize', handleResize);
  };
}, []);
```

---

## 类型8：性能问题

### 问题模式
```javascript
// 错误：列表渲染无 key 或使用 index 作为 key
items.map((item, index) => <Item key={index} data={item} />);
```

### 修复策略

**策略1：使用唯一 ID**
```javascript
items.map(item => <Item key={item.id} data={item} />);
```

**策略2：虚拟列表（大数据量）**
```javascript
import { FixedSizeList } from 'react-window';

<FixedSizeList
  height={600}
  itemCount={items.length}
  itemSize={50}
>
  {({ index, style }) => (
    <Item key={items[index].id} data={items[index]} style={style} />
  )}
</FixedSizeList>
```

**策略3：React.memo + useCallback**
```javascript
const MemoizedItem = React.memo(Item);

const Parent = () => {
  const handleClick = useCallback((id) => {
    console.log(id);
  }, []);
  
  return items.map(item => (
    <MemoizedItem key={item.id} data={item} onClick={handleClick} />
  ));
};
```

---

## 修复策略选择指南

| 问题类型 | 推荐策略 | 注意事项 |
|----------|----------|----------|
| 空值错误 | 可选链 + 空值合并 | 考虑是否需要默认值 |
| 类型错误 | 类型检查 + 可选调用 | 避免静默失败 |
| 异步时序 | 清理函数 + AbortController | 必须处理卸载场景 |
| 状态更新 | 不可变更新 | React 核心原则 |
| 事件绑定 | 箭头函数或 bind | 类组件特有问题 |
| 跨域问题 | 代理或后端配置 | 生产环境需后端配合 |
| 内存泄漏 | 清理副作用 | useEffect 必须返回清理函数 |
| 性能问题 | memo + 虚拟列表 | 先测量再优化 |
