# 主流框架排查指南

本文档提供 React、Vue、Angular、Svelte、Next.js、Nuxt 和小程序的常见问题排查路径。

---

## React 排查路径

### 组件未渲染

```
组件未渲染？
  ├─ 是 → 检查 JSX 返回值
  │         ├─ null/undefined → 检查条件渲染逻辑
  │         └─ 正常 → 检查 return 前逻辑
  │
  └─ 否 → 检查是否在 render 中
            ├─ 是 → 使用 React DevTools 检查组件树
            └─ 否 → 检查状态管理
```

### 状态不更新

```
状态不更新？
  ├─ setState 调用了？
  │     ├─ 否 → 添加 setState 调用
  │     └─ 是 → 检查 state 是否不可变更新
  │
  └─ 是 → 检查组件是否正确订阅
        ├─ 类组件 → 检查 this.setState 正确性
        └─ 函数组件 → 检查 useState/useReducer 使用
```

### props 传值错误

```
props 传值错误？
  ├─ 父组件传递了？
  │     ├─ 否 → 在父组件添加传递
  │     └─ 是 → 检查传递方式
  │
  └─ 是 → 检查子组件 props 接收
```

### React 常见问题速查

| 问题类型 | 典型症状 | 排查要点 |
|---------|---------|----------|
| **useEffect 依赖问题** | 无限循环、effect 不执行 | 检查依赖数组是否完整 |
| **useState 异步问题** | 获取到旧值 | 使用 useEffect 监听或函数式更新 |
| **Context 穿透失效** | 子组件未收到值 | 检查 Provider 包裹顺序和 value 变化 |
| **useRef 无法触发重渲染** | 改变 ref 值组件不更新 | ref 只存储引用，需配合 state 使用 |
| **事件处理函数 this 丢失** | this 为 undefined | 使用箭头函数或 bind |
| **React 18 并发模式** | 状态更新顺序错乱 | 检查是否使用了 startTransition |
| **闭包陷阱** | 捕获旧的 state 值 | 使用 useRef 存储最新值或函数式更新 |

### React 调试工具

- React DevTools
- Redux DevTools

---

## React Hooks 专项排查

### useEffect 常见问题

```javascript
// 问题1：无限循环
useEffect(() => {
  setCount(count + 1); // 依赖数组包含 setCount 导致无限循环
}, [count, setCount]);

// 解决方案：使用函数式更新
useEffect(() => {
  setCount(c => c + 1);
}, []);

// 问题2：异步时机问题
useEffect(() => {
  fetchData().then(data => setData(data)); // 组件可能已卸载
}, []);

// 解决方案：使用 AbortController 或 cleanup
useEffect(() => {
  const controller = new AbortController();
  fetchData({ signal: controller.signal })
    .then(data => setData(data))
    .catch(err => {
      if (err.name !== 'AbortError') console.error(err);
    });
  return () => controller.abort();
}, []);

// 问题3：依赖数组遗漏
useEffect(() => {
  console.log(user.name); // user 变化时不会重新执行
}, []); // 缺少 user 依赖

// 解决方案：添加正确依赖
useEffect(() => {
  console.log(user.name);
}, [user]);
```

### useState 常见问题

```javascript
// 问题：获取到旧值
const [count, setCount] = useState(0);
const handleClick = () => {
  setCount(count + 1);
  console.log(count); // 仍然是旧值
};

// 解决方案1：使用 useEffect
useEffect(() => {
  console.log(count);
}, [count]);

// 解决方案2：函数式更新
const handleClick = () => {
  setCount(prev => prev + 1);
};
```

### 自定义 Hook 常见问题

```javascript
// 问题：Hook 在条件语句中调用
function useUserData(id) {
  const [user, setUser] = useState(null);
  if (!id) return null; // ❌ 条件返回 - 违反 Hook 规则
  // ...
}

// 解决方案：始终保持 Hook 调用
function useUserData(id) {
  const [user, setUser] = useState(null);
  useEffect(() => {
    if (!id) return;
    // ...
  }, [id]);
  
  return user; // ✅ 始终返回值
}
```

---

## Vue 排查路径

### 组件未渲染

```
组件未渲染？
  ├─ 是 → 检查 template 返回值
  │         ├─ v-if vs v-show 区别
  │         └─ template 标签使用
  │
  └─ 否 → 检查组件是否正确注册
```

### 数据不响应

```
数据不响应？
  ├─ 是否在 data() 中定义？
  │     ├─ 否 → 添加到 data()
  │     └─ 是 → 检查是否直接修改数组/对象
  │           ├─ 是 → 使用 Vue.set 或替换数组
  │           └─ 否 → 检查计算属性依赖
```

### Vue 常见问题速查

| 问题类型 | 典型症状 | 排查要点 |
|---------|---------|----------|
| **响应式失效** | 数据变化 UI 不更新 | 检查是否在 data() 中定义 |
| **v-for key 问题** | 列表渲染错乱 | 检查 key 是否唯一且稳定 |
| **computed vs watch** | 逻辑混淆 | computed 用于计算，watch 用于副作用 |
| **props 双向绑定** | 子组件修改 prop | 使用 emits 定义事件 |
| **Vue3 Composition API** | 响应式丢失 | 检查 ref vs reactive 使用 |
| **slot 作用域** | 插槽无法访问数据 | 检查作用域插槽用法 |

### Vue 调试工具

- Vue DevTools

---

## Vue3 Composition API 专项排查

### ref vs reactive

```javascript
// 问题：解构响应式对象丢失响应
const state = reactive({ count: 0 });
const { count } = state; // ❌ 丢失响应
count++; // 不生效

// 解决方案1：使用 toRef
const { count } = toRef(state, 'count');

// 解决方案2：使用 toRefs
const { count } = toRefs(state);

// 问题：ref 作为对象属性
const obj = reactive({ count: ref(0) });
console.log(obj.count); // ❌ 需要 .value
console.log(obj.count.value); // ✅

// 解决方案：使用 toRaw
import { toRaw } from 'vue';
const raw = toRaw(obj);
```

### watch 常见问题

```javascript
// 问题：watch 监听不到对象属性变化
const state = reactive({ user: { name: 'Tom' } });
watch(() => state.user, () => {}); // ❌ 监听不到 name 变化

// 解决方案：使用 deep 选项
watch(() => state.user, () => {}, { deep: true });

// 或监听具体属性
watch(() => state.user.name, () => {});
```

---

## Next.js 排查路径

### 页面 404 错误

```
页面 404？
  ├─ 检查文件路由
  │     ├─ pages/ 或 app/ 目录结构
  │     └─ 动态路由 [id] 格式
  │
  ├─ 检查 getStaticPaths
  │     ├─ fallback 配置
  │     └─ paths 是否包含当前路径
  │
  └─ 检查中间件重定向
```

### SSR/SSG 数据问题

```
SSR/SSG 数据问题？
  ├─ getServerSideProps
  │     ├─ 返回 props 格式正确
  │     └─ 检查序列化问题（Date/Function）
  │
  ├─ getStaticProps
  │     ├─ revalidate 配置
  │     └─ 构建时数据获取
  │
  └─ App Router
        ├─ Server Component vs Client Component
        └─ 'use client' 指令位置
```

### Hydration 错误

```
Hydration 错误？
  ├─ 检查服务端/客户端渲染差异
  │     ├─ 使用 typeof window 判断环境
  │     └─ 避免随机值/时间戳渲染
  │
  └─ 检查 useEffect 使用
        ├─ 仅客户端执行的逻辑
        └─ 使用 suppressHydrationWarning
```

### Next.js 常见问题速查

| 问题类型 | 典型症状 | 排查要点 |
|---------|---------|----------|
| **Hydration 不匹配** | 控制台 hydration 警告 | 检查服务端/客户端渲染差异 |
| **App Router 客户端/服务端** | API 调用失败 | 检查 'use client' 位置 |
| **getServerSideProps 性能** | 每次请求都执行 | 考虑 ISR 或静态生成 |
| **Image 组件加载失败** | 图片不显示 | 检查 src、layout 配置 |
| **动态路由参数** | 参数获取不到 | 检查 useParams vs searchParams |
| **中间件重定向** | 无限重定向循环 | 检查匹配规则和条件 |

### Next.js 调试工具

- Next.js DevTools（实验性）
- React DevTools

---

## Next.js App Router 专项排查

### 'use client' 指令问题

```javascript
// 问题：在 Server Component 中使用 useState
// app/page.tsx (默认是 Server Component)
export default function Page() {
  const [count, setCount] = useState(0); // ❌ 错误
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}

// 解决方案1：移到 Client Component
'use client';
export default function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}

// 解决方案2：分离组件
// app/page.tsx (Server Component)
import Counter from './Counter';
export default function Page() {
  return <Counter />;
}

// app/Counter.tsx (Client Component)
'use client';
export default function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}
```

### 数据获取问题

```javascript
// 问题：在 Server Component 中使用 localStorage
// app/page.tsx
export default function Page() {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  // ⚠️ 不推荐
}

// 解决方案：使用 useEffect 在客户端获取
'use client';
import { useEffect, useState } from 'react';
export default function Page() {
  const [token, setToken] = useState(null);
  useEffect(() => {
    setToken(localStorage.getItem('token'));
  }, []);
  return <div>{token}</div>;
}
```

---

## 小程序排查路径

### 页面不跳转

```
页面不跳转？
  ├─ 检查 wx.navigateTo 参数
  │     ├─ url 路径错误 → 修正路径
  │     └─ 页面未在 app.json 注册
  │
  └─ 检查是否有阻止跳转逻辑
```

### 接口请求失败

```
接口请求失败？
  ├─ 检查 wx.request 配置
  │     ├─ url 是否完整
  │     ├─ method 是否正确
  │     └─ header 是否正确
  │
  └─ 检查开发工具是否开启域名校验
```

### 小程序常见问题速查

| 问题类型 | 典型症状 | 排查要点 |
|---------|---------|----------|
| **setData 性能** | 页面卡顿 | 减少 setData 调用次数和数据量 |
| **页面栈限制** | navigateTo 失败 | 检查页面栈深度（最多10层） |
| **自定义组件** | 组件不显示 | 检查 component 声明和引用 |
| **分享功能** | 分享按钮不生效 | 检查 onShareAppMessage |
| **登录态维护** | token 失效 | 检查 checkSession |

---

## Angular 排查路径

### 组件未渲染

```
组件未渲染？
  ├─ 检查模板语法
  │     ├─ *ngIf 条件是否为 false
  │     └─ 选择器是否正确
  │
  ├─ 检查模块声明
  │     ├─ 组件是否在 declarations 中
  │     └─ 是否正确导入 CommonModule
  │
  └─ 检查变更检测
        ├─ OnPush 策略影响
        └─ 手动触发 ChangeDetectorRef
```

### 依赖注入失败

```
依赖注入失败？
  ├─ NullInjectorError
  │     ├─ 服务未在 providers 中注册
  │     └─ providedIn 配置错误
  │
  └─ 检查注入层级
        ├─ 组件级 vs 模块级
        └─ providedIn: 'root' 使用
```

### Angular 调试工具

- Angular DevTools
- Augury（已废弃，使用 Angular DevTools）

---

## Svelte 排查路径

### 组件未渲染

```
组件未渲染？
  ├─ 检查条件渲染
  │     ├─ {#if} 条件是否为 false
  │     └─ 变量是否响应式声明
  │
  └─ 检查组件导入
        ├─ import 路径是否正确
        └─ 组件是否正确实例化
```

### 响应式失效

```
响应式失效？
  ├─ 检查 $: 标签使用
  │     ├─ 依赖变量是否正确声明
  │     └─ 赋值是否触发响应
  │
  └─ 检查 store 订阅
        ├─ $store 语法是否正确
        └─ store 是否正确导出
```

### Svelte 调试工具

- Svelte DevTools
- 控制台调试：`{@debug variable}`

---

## Nuxt 排查路径

### 页面路由问题

```
页面路由问题？
  ├─ 检查 pages/ 目录结构
  │     ├─ 文件命名规范
  │     └─ 动态路由 [slug].vue
  │
  └─ 检查 nuxt.config.ts
        ├─ router 配置
        └─ middleware 设置
```

### 数据获取问题

```
数据获取问题？
  ├─ useFetch / useAsyncData
  │     ├─ key 是否唯一
  │     └─ SSR 兼容性
  │
  └─ 检查 API 调用
        ├─ 运行时配置 useRuntimeConfig
        └─ 服务端代理配置
```

### Nuxt 调试工具

- Nuxt DevTools
- Vue DevTools

---

## 通用调试技巧

### 控制台调试

```javascript
// 打印对象结构
console.log(JSON.stringify(obj, null, 2));

// 表格形式展示数组
console.table(array);

// 计时分析
console.time('操作');
console.timeEnd('操作');

// 堆栈追踪
console.trace();
```

### 断点调试

```
1. Sources 面板设置断点
2. debugger; 语句
3. 条件断点（右键断点设置条件）
4. XHR/Fetch 断点（网络请求断点）
```

### 网络调试

```
Network 面板检查：
├─ 请求状态码
├─ 请求/响应头
├─ 请求/响应体
├─ 时间瀑布流
└─ 请求阻塞分析
```
