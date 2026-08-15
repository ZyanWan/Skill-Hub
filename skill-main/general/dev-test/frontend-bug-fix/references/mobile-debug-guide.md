# 移动端问题排查指南

本文档提供移动端 Web 和小程序常见问题的排查路径和解决方案。

---

## 移动端 Web 常见问题

### 300ms 点击延迟

**问题描述**：移动端浏览器在 click 事件触发前会有 300ms 延迟，用于判断用户是点击还是缩放。

**解决方案**：

```javascript
// 方案1：使用 touch 事件
element.addEventListener('touchend', (e) => {
  e.preventDefault();
  handleClick();
});

// 方案2：使用 FastClick 库
import FastClick from 'fastclick';
FastClick.attach(document.body);

// 方案3：设置 viewport 禁用缩放（推荐）
<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">
```

---

### 1px 边框问题

**问题描述**：在 dpr=2/3 的屏幕上，CSS 设置的 1px 边框实际显示为 2px/3px。

**解决方案**：

```css
/* 方案1：使用 transform 缩放 */
.border-1px {
  position: relative;
}
.border-1px::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 1px;
  transform: scaleY(0.5);
  transform-origin: 0 0;
  background: #ddd;
}

/* 方案2：使用 border-image */
.border-1px {
  border: 1px solid #ddd;
  border-image: linear-gradient(#ddd, #ddd) 0 0 fill / 1px 0;
}

/* 方案3：使用 CSS 变量（推荐）*/
@media (-webkit-min-device-pixel-ratio: 2) {
  :root {
    --border-width: 0.5px;
  }
}
@media (-webkit-min-device-pixel-ratio: 3) {
  :root {
    --border-width: 0.333px;
  }
}
.border {
  border: var(--border-width) solid #ddd;
}
```

---

### 安全区域适配

**问题描述**：iPhone X 及以上机型存在刘海屏，需要适配安全区域。

**解决方案**：

```css
/* 使用 env() 函数 */
.safe-area-top {
  padding-top: env(safe-area-inset-top);
}

.safe-area-bottom {
  padding-bottom: env(safe-area-inset-bottom);
}

.safe-area-left {
  padding-left: env(safe-area-inset-left);
}

.safe-area-right {
  padding-right: env(safe-area-inset-right);
}

/* 完整安全区域 */
.container {
  padding: env(safe-area-inset-top) env(safe-area-inset-right) 
           env(safe-area-inset-bottom) env(safe-area-inset-left);
}
```

---

### 固定定位失效

**问题描述**：移动端某些浏览器中，fixed 定位元素在键盘弹出时位置错乱。

**解决方案**：

```javascript
// 方案1：使用 position: sticky 替代
.sticky-header {
  position: sticky;
  top: 0;
  z-index: 100;
}

// 方案2：动态切换 fixed 为 absolute
const handleFocus = () => {
  document.querySelector('.fixed-element').style.position = 'absolute';
};

const handleBlur = () => {
  document.querySelector('.fixed-element').style.position = 'fixed';
};
```

---

### 滚动穿透问题

**问题描述**：弹窗打开后，底层页面仍可滚动。

**解决方案**：

```javascript
// 方案1：阻止弹窗背景滚动
const openModal = () => {
  document.body.style.overflow = 'hidden';
  document.body.style.position = 'fixed';
};

const closeModal = () => {
  document.body.style.overflow = '';
  document.body.style.position = '';
};

// 方案2：精确控制滚动容器
const openModal = () => {
  const scrollY = window.scrollY;
  document.body.style.position = 'fixed';
  document.body.style.top = `-${scrollY}px`;
};

const closeModal = () => {
  const scrollY = document.body.style.top;
  document.body.style.position = '';
  document.body.style.top = '';
  window.scrollTo(0, Math.abs(parseInt(scrollY || '0')));
};
```

---

### 输入法遮挡问题

**问题描述**：输入框聚焦时，键盘遮挡输入框。

**解决方案**：

```javascript
// 监听输入框聚焦，平滑滚动到可视区域
const input = document.querySelector('input');
input.addEventListener('focus', () => {
  setTimeout(() => {
    input.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 300);
});

// 或使用 adjust-position 属性（支付宝小程序）
<input adjust-position="{{true}}" />

// 或使用 cursor-spacing 属性（支付宝小程序）
<input cursor-spacing="100" />
```

---

## iOS 专项问题

### 橡皮筋效果

**问题描述**：iOS Safari 页面滚动到边界时会有橡皮筋效果。

**解决方案**：

```css
/* 禁用橡皮筋效果 */
html, body {
  overflow: hidden;
  height: 100%;
}

/* 或仅在特定容器禁用 */
.no-bounce {
  overflow-y: scroll;
  -webkit-overflow-scrolling: touch;
}
```

---

### 输入框样式问题

**问题描述**：iOS 上输入框有默认圆角、阴影样式。

**解决方案**：

```css
/* 重置 iOS 输入框样式 */
input, textarea {
  -webkit-appearance: none;
  border-radius: 0;
  outline: none;
}

/* 禁用自动大写 */
input {
  -webkit-text-fill-color: inherit;
  caret-color: inherit;
}

/* 禁用自动更正 */
input {
  autocorrect: off;
  autocapitalize: off;
  spellcheck: false;
}
```

---

### 滚动卡顿

**问题描述**：iOS 滚动不流畅，有卡顿感。

**解决方案**：

```css
/* 启用硬件加速 */
.scrollable {
  -webkit-overflow-scrolling: touch;
  overflow-y: scroll;
}

/* 使用 transform 启用 GPU 加速 */
.gpu-accelerated {
  transform: translateZ(0);
  will-change: transform;
}
```

---

### 位置信息获取失败

**问题描述**：iOS 13+ 需要用户授权才能获取位置。

**解决方案**：

```javascript
// 检查授权状态
const checkPermission = async () => {
  if ('permissions' in navigator) {
    const result = await navigator.permissions.query({ name: 'geolocation' });
    console.log(result.state); // 'granted', 'denied', 'prompt'
  }
};

// 请求授权
const getLocation = () => {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      console.log(position.coords);
    },
    (error) => {
      console.error(error);
    },
    {
      enableHighAccuracy: true,
      timeout: 5000,
      maximumAge: 0
    }
  );
};
```

---

## Android 专项问题

### 全面屏适配

**问题描述**：全面屏手机需要适配屏幕圆角和导航栏。

**解决方案**：

```css
/* 适配圆角 */
@media (min-aspect-ratio: 19.5/9) {
  .fullscreen {
    padding-bottom: constant(safe-area-inset-bottom);
    padding-bottom: env(safe-area-inset-bottom);
  }
}

/* 适配导航栏 */
@supports (bottom: env(safe-area-inset-bottom)) {
  .bottom-nav {
    padding-bottom: calc(20px + env(safe-area-inset-bottom));
  }
}
```

---

### WebView 调试

**问题描述**：Android WebView 问题难以排查。

**解决方案**：

```java
// 开启 WebView 调试
if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.KITKAT) {
    WebView.setWebContentsDebuggingEnabled(true);
}
```

```javascript
// 在 Chrome 中调试
// 1. 手机开启开发者选项
// 2. 连接电脑
// 3. Chrome 地址栏输入 chrome://inspect
```

---

## 小程序专项问题

### setData 性能问题

**问题描述**：频繁调用 setData 或数据量过大导致页面卡顿。

**解决方案**：

```javascript
// 问题：频繁 setData
this.setData({ count: this.data.count + 1 }); // ❌ 每次都触发渲染

// 解决方案1：合并多次 setData
this.setData({
  count: this.data.count + 1,
  name: 'newName'
});

// 解决方案2：使用数据路径更新
this.setData({
  'list[0].name': 'newName', // 只更新特定路径
  'object.key': 'value'
});

// 解决方案3：使用 this.data 直接修改后一次性更新（仅用于非响应式场景）
const list = this.data.list;
list[0].name = 'newName';
this.setData({ list }); // 只调用一次
```

---

### 页面栈超限

**问题描述**：wx.navigateTo 失败，提示页面栈超限。

**解决方案**：

```javascript
// 方案1：使用 wx.switchTab 跳转 TabBar 页面
wx.switchTab({ url: '/pages/index/index' });

// 方案2：使用 wx.redirectTo 替换当前页面
wx.redirectTo({ url: '/pages/new/new' });

// 方案3：使用 wx.reLaunch 关闭所有页面打开新页面
wx.reLaunch({ url: '/pages/new/new' });

// 方案4：检查并返回上一页
const pages = getCurrentPages();
if (pages.length >= 10) {
  wx.navigateBack();
} else {
  wx.navigateTo({ url: '/pages/new/new' });
}
```

---

### 自定义组件样式隔离

**问题描述**：组件样式无法生效或受到外部影响。

**解决方案**：

```json
// component.json 中配置
{
  "component": true,
  "styleIsolation": "isolated"
}
```

```css
/* isolated: 样式隔离 */
/* shared: 样式可影响外部 */
/* apply-shared: 外部样式可影响组件内部 */
```

---

### 分享功能失效

**问题描述**：分享按钮点击无效或回调不触发。

**解决方案**：

```javascript
// 必须定义在 Page 级别
Page({
  onShareAppMessage() {
    return {
      title: '分享标题',
      path: '/pages/index/index?id=123',
      imageUrl: '/images/share.png'
    };
  },
  
  // 监听分享成功
  onShareTimeline() {
    return {
      title: '分享标题',
      query: 'id=123',
      imageUrl: '/images/share.png'
    };
  }
});
```

---

### 登录态维护

**问题描述**：token 失效导致接口调用失败。

**解决方案**：

```javascript
// 方案1：使用 checkSession 检查登录态
const checkLogin = () => {
  return new Promise((resolve, reject) => {
    wx.checkSession({
      success: () => {
        // session 未过期
        resolve(true);
      },
      fail: () => {
        // session 已过期，需要重新登录
        login().then(resolve).catch(reject);
      }
    });
  });
};

// 方案2：封装统一的请求方法
const request = (options) => {
  return new Promise((resolve, reject) => {
    const token = wx.getStorageSync('token');
    wx.request({
      ...options,
      header: {
        ...options.header,
        'Authorization': `Bearer ${token}`
      },
      success: (res) => {
        if (res.statusCode === 401) {
          // token 失效，尝试刷新
          refreshToken().then(() => {
            request(options).then(resolve).catch(reject);
          });
        } else {
          resolve(res.data);
        }
      },
      fail: reject
    });
  });
};
```

---

## 移动端调试技巧

### 远程调试

```bash
# iOS Safari 调试
# 1. iPhone 设置 → Safari → 高级 → Web 检查器 → 开启
# 2. Mac Safari → 开发 → iPhone → 选择页面

# Android Chrome 调试
# 1. 手机开启开发者选项 → USB 调试
# 2. Chrome → chrome://inspect → 设备列表
```

### 模拟器调试

```bash
# 使用 Xcode Simulator（iOS）
# 1. Xcode → Open Developer Tool → Simulator
# 2. Safari → 开发 → 模拟器

# 使用 Android Emulator
# 1. Android Studio → AVD Manager
# 2. Chrome → chrome://inspect
```

### 常用调试代码

```javascript
// 打印设备信息
console.log('User Agent:', navigator.userAgent);
console.log('Screen:', screen.width, 'x', screen.height);
console.log('Pixel Ratio:', window.devicePixelRatio);
console.log('Safe Area:', {
  top: env(safe-area-inset-top),
  bottom: env(safe-area-inset-bottom)
});

// 检测网络类型
wx.getNetworkType({
  success: (res) => {
    console.log('Network Type:', res.networkType);
  }
});
```
