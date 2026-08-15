# 性能问题排查指南

本文档提供前端性能问题的排查路径、分析方法和优化方案。

---

## 性能指标体系

### Core Web Vitals

| 指标 | 全称 | 目标值 | 说明 |
|------|------|--------|------|
| **LCP** | Largest Contentful Paint | < 2.5s | 最大内容绘制，衡量加载性能 |
| **FID** | First Input Delay | < 100ms | 首次输入延迟，衡量交互性能 |
| **CLS** | Cumulative Layout Shift | < 0.1 | 累积布局偏移，衡量视觉稳定性 |

### 其他重要指标

| 指标 | 说明 | 目标值 |
|------|------|--------|
| **FP** | First Paint 首次绘制 | < 1s |
| **FCP** | First Contentful Paint 首次内容绘制 | < 1.8s |
| **TTI** | Time to Interactive 可交互时间 | < 3.8s |
| **TBT** | Total Blocking Time 总阻塞时间 | < 200ms |

---

## 白屏问题

### 排查路径

```
白屏问题？
  ├─ JavaScript 执行阻塞
  │     ├─ 检查 script 标签位置（应在 body 底部）
  │     ├─ 检查是否有大型同步脚本
  │     └─ 检查是否有死循环
  │
  ├─ CSS 阻塞
  │     ├─ 检查 CSS 是否在 head 中
  │     ├─ 检查是否有大型内联 CSS
  │     └─ 检查 @import 嵌套
  │
  ├─ 资源加载失败
  │     ├─ 检查 CDN 是否可访问
  │     ├─ 检查资源路径是否正确
  │     └─ 检查是否有 404 请求
  │
  └─ SSR/首屏渲染问题
        ├─ 检查服务端是否正常返回 HTML
        ├─ 检查是否有 hydration 错误
        └─ 检查首屏数据是否需要客户端请求
```

### 常见原因及解决方案

```javascript
// 问题1：同步脚本阻塞渲染
<head>
  <script src="large-library.js"></script> // ❌ 阻塞
</head>

// 解决方案：使用 defer/async
<head>
  <script src="large-library.js" defer></script> // ✅ defer：顺序执行，HTML 解析后执行
  <script src="analytics.js" async></script>    // ✅ async：异步执行，不保证顺序
</head>


// 问题2：首屏需要客户端请求数据
// app/page.tsx (SSR)
export default function Page() {
  const { data } = useFetch('/api/data'); // ❌ 客户端请求导致白屏
  return <div>{data}</div>;
}

// 解决方案：服务端预取数据
// app/page.tsx
async function getData() {
  const res = await fetch('/api/data');
  return res.json();
}

export default async function Page() {
  const data = await getData(); // ✅ 服务端预取
  return <div>{data}</div>;
}
```

---

## 卡顿/掉帧问题

### 排查路径

```
卡顿问题？
  ├─ JavaScript 执行过长
  │     ├─ 检查是否有大量计算
  │     ├─ 检查是否有大循环
  │     └─ 检查是否有长任务（Long Task）
  │
  ├─ 频繁重排/重绘
  │     ├─ 检查是否频繁修改 DOM 样式
  │     ├─ 检查是否读取布局属性
  │     └─ 检查是否有动画
  │
  ├─ 内存问题
  │     ├─ 检查是否有内存泄漏
  │     ├─ 检查是否创建大量对象
  │     └─ 检查闭包是否释放
  │
  └─ React/ Vue 渲染问题
        ├─ 检查是否有不必要的重渲染
        ├─ 检查是否缺少 memo/computed
        └─ 检查虚拟列表是否缺失
```

### 常见原因及解决方案

```javascript
// 问题1：读取布局属性导致重排
// ❌ 每次循环都读取 offsetHeight，触发重排
for (let i = 0; i < 100; i++) {
  div.style.height = div.offsetHeight + 1 + 'px';
}

// ✅ 先读取，缓存值，再修改
let height = div.offsetHeight;
for (let i = 0; i < 100; i++) {
  height += 1;
}
div.style.height = height + 'px';


// 问题2：React 不必要的重渲染
// ❌ 父组件状态变化导致子组件重渲染
function Parent() {
  const [count, setCount] = useState(0);
  return <Child />; // count 变化时 Child 会重渲染
}

// ✅ 使用 React.memo 优化
const Child = React.memo(function Child() {
  return <div>Child</div>;
});


// 问题3：Vue 未使用计算属性
// ❌ 方法每次渲染都执行
<template>
  <div>{{ formatPrice(price) }}</div>
</template>

// ✅ 使用计算属性缓存
computed: {
  formattedPrice() {
    return this.formatPrice(this.price);
  }
}
```

---

## 内存泄漏问题

### 常见泄漏场景

| 场景 | 说明 | 解决方案 |
|------|------|----------|
| **定时器未清理** | setInterval/setTimeout 未在组件卸载时清除 | 在 useEffect/ngOnDestroy 中清理 |
| **事件监听未移除** | addEventListener 未移除 | 在 useEffect/ngOnDestroy 中移除 |
| **闭包引用** | 闭包持有大对象引用 | 及时释放引用 |
| **全局变量** | 意外创建全局变量 | 使用严格模式 |
| **Map/Set 持续增长** | 缓存未设置上限 | 定期清理或使用 LRU |

### 排查代码示例

```javascript
// 问题1：定时器未清理
useEffect(() => {
  const timer = setInterval(() => {
    fetchData();
  }, 1000);
  
  return () => clearInterval(timer); // ✅ 清理定时器
}, []);


// 问题2：事件监听未移除
useEffect(() => {
  const handleResize = () => {
    setWidth(window.innerWidth);
  };
  
  window.addEventListener('resize', handleResize);
  
  return () => {
    window.removeEventListener('resize', handleResize); // ✅ 移除监听
  };
}, []);


// 问题3：闭包引用大对象
function useData() {
  const largeData = new Array(1000000).fill('data');
  
  // ❌ 闭包持有 largeData
  const handler = () => {
    console.log(largeData);
  };
  
  // ✅ 使用 useRef 避免闭包问题
  const dataRef = useRef(largeData);
  const handler = () => {
    console.log(dataRef.current);
  };
}
```

---

## 大列表渲染问题

### 排查路径

```
列表渲染卡顿？
  ├─ 是否使用虚拟列表
  │     ├─ 否 → 使用 react-virtual/virtual-list
  │     └─ 是 → 检查窗口大小配置
  │
  ├─ key 是否正确
  │     ├─ 使用 index → 改为唯一 ID
  │     └─ 使用随机值 → 改为稳定 ID
  │
  └─ 是否有复杂子组件
        ├─ 是 → 使用 React.memo 优化
        └─ 否 → 检查列表项复杂度
```

### 解决方案

```javascript
// 问题：大量列表项导致卡顿
// ❌ 渲染 10000 个元素
<div>
  {items.map((item, index) => (
    <div key={index}>{item.name}</div> // ❌ 使用 index 作为 key
  ))}
</div>

// ✅ 方案1：使用唯一 ID
<div>
  {items.map(item => (
    <div key={item.id}>{item.name}</div> // ✅ 使用稳定 ID
  ))}
</div>


// ✅ 方案2：使用虚拟列表
import { FixedSizeList } from 'react-window';

function ItemList({ items }) {
  return (
    <FixedSizeList
      height={600}
      itemCount={items.length}
      itemSize={50}
      width="100%"
    >
      {({ index, style }) => (
        <div style={style}>
          {items[index].name}
        </div>
      )}
    </FixedSizeList>
  );
}


// ✅ 方案3：分页加载
function ItemList({ items }) {
  const [page, setPage] = useState(1);
  const pageSize = 50;
  const currentItems = items.slice(0, page * pageSize);
  
  return (
    <div>
      {currentItems.map(item => (
        <div key={item.id}>{item.name}</div>
      ))}
      <button onClick={() => setPage(p => p + 1)}>
        加载更多
      </button>
    </div>
  );
}
```

---

## 网络请求优化

### 请求优化策略

| 策略 | 说明 | 实施方法 |
|------|------|----------|
| **减少请求数** | 合并资源、接口 | Code Splitting、BFF |
| **减少请求体积** | 压缩、Tree Shaking | gzip、minify |
| **CDN 加速** | 静态资源走 CDN | 配置 CDN |
| **缓存策略** | 利用浏览器缓存 | Cache-Control、ETag |
| **懒加载** | 延迟加载非首屏资源 | Intersection Observer |
| **预加载** | 提前加载关键资源 | preload、prefetch |

### 代码示例

```javascript
// 方案1：接口合并
// ❌ 多个请求
Promise.all([
  fetch('/api/user'),
  fetch('/api/posts'),
  fetch('/api/comments')
]);

// ✅ 单一接口 /graphql
query {
  user { name }
  posts { title }
  comments { content }
}


// 方案2：请求缓存
function useUserData(id) {
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    let cache = userCache.get(id);
    if (cache) {
      setUser(cache);
      return;
    }
    
    fetch(`/api/users/${id}`)
      .then(res => res.json())
      .then(data => {
        userCache.set(id, data);
        setUser(data);
      });
  }, [id]);
  
  return user;
}


// 方案3：图片懒加载
function Image({ src, alt }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef();
  
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsLoaded(true);
        observer.disconnect();
      }
    });
    
    observer.observe(imgRef.current);
    return () => observer.disconnect();
  }, []);
  
  return <img ref={imgRef} src={isLoaded ? src : ''} alt={alt} />;
}
```

---

## 性能分析工具

### Chrome DevTools

```javascript
// Performance 面板分析步骤：
// 1. 打开 Performance 面板
// 2. 点击录制按钮
// 3. 执行问题操作
// 4. 停止录制
// 5. 分析：

// 关键指标：
// - FPS: 低于 60 需要优化
// - Main: 主线程活动，查看长任务
// - GPU: GPU 使用情况
// - Network: 网络请求时序
```

### Lighthouse

```bash
# 使用 Lighthouse
// 1. Chrome DevTools → Lighthouse 面板
// 2. 选择分析范围（移动端/桌面端）
// 3. 选择分析类别（性能/可访问性/最佳实践/SEO）
// 4. 点击分析

// 性能分数：
// 90-100: 优秀（绿色）
// 50-89: 需要改进（橙色）
// 0-49: 差（红色）
```

### React Profiler

```javascript
// 使用 React Profiler
// 1. 导入 profiler
import { Profiler } from 'react';

// 2. 包裹组件
<Profiler id="App" onRender={onRenderCallback}>
  <App />
</Profiler>

// 3. 回调函数
function onRenderCallback(
  id,
  phase,
  actualDuration,
  baseDuration,
  startTime,
  commitTime
) {
  console.log(`${id} ${phase}: ${actualDuration}ms`);
}
```

---

## 性能优化 Checklist

### 加载性能

- [ ] 启用 gzip/brotli 压缩
- [ ] 静态资源使用 CDN
- [ ] 图片使用 WebP 格式
- [ ] 图片使用懒加载
- [ ] CSS/JS 使用 Code Splitting
- [ ] 关键 CSS 内联，非关键 CSS 异步
- [ ] 预加载关键资源（preload）
- [ ] 预连接第三方域名（preconnect）

### 渲染性能

- [ ] 避免频繁 DOM 操作
- [ ] 使用 CSS transform/opacity 做动画
- [ ] 使用 requestAnimationFrame
- [ ] 长列表使用虚拟滚动
- [ ] React 使用 React.memo/useMemo/useCallback
- [ ] Vue 使用 computed/watch

### 内存管理

- [ ] 及时清理定时器
- [ ] 及时移除事件监听
- [ ] 避免全局变量
- [ ] 定期清理缓存
- [ ] 避免创建大量对象
