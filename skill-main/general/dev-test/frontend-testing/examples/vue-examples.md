# Vue 测试示例

> **说明**：本文件中的示例为教学目的编写的简化示例，用于演示测试模式。
> 真实项目案例请参考 [real-world-examples.md](./real-world-examples.md)

---

## ⚠️ AI使用注意

使用这些示例作为参考时，AI必须注意：

1. **验证API存在性**：确保使用的API在当前版本的Vue Test Utils中存在
2. **适配项目结构**：根据实际项目调整导入路径和配置
3. **检查依赖版本**：Vue 3 + Vitest 与 Vue 2 + Jest 的API有差异

---

## 示例 2.1：基础组件测试

**输入代码：**
```vue
<template>
  <div class="counter">
    <span data-testid="count">{{ count }}</span>
    <button @click="increment">+1</button>
    <button @click="decrement">-1</button>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const count = ref(0);
const increment = () => count.value++;
const decrement = () => count.value--;
</script>
```

**输出测试：**
```javascript
import { mount } from '@vue/test-utils';
import Counter from './Counter.vue';

describe('Counter', () => {
  it('should render initial count', () => {
    const wrapper = mount(Counter);
    expect(wrapper.find('[data-testid="count"]').text()).toBe('0');
  });

  it('should increment count', async () => {
    const wrapper = mount(Counter);
    await wrapper.findAll('button')[0].trigger('click');
    expect(wrapper.find('[data-testid="count"]').text()).toBe('1');
  });

  it('should decrement count', async () => {
    const wrapper = mount(Counter);
    await wrapper.findAll('button')[1].trigger('click');
    expect(wrapper.find('[data-testid="count"]').text()).toBe('-1');
  });
});
```

---

## 示例 2.2：表单组件测试

**输入代码：**
```vue
<template>
  <form @submit.prevent="handleSubmit" data-testid="login-form">
    <input 
      v-model="username"
      data-testid="username"
      placeholder="用户名"
    />
    <span v-if="errors.username" data-testid="username-error">
      {{ errors.username }}
    </span>
    <button type="submit" :disabled="loading">
      {{ loading ? '登录中...' : '登录' }}
    </button>
  </form>
</template>

<script setup>
import { ref, reactive } from 'vue';

const username = ref('');
const loading = ref(false);
const errors = reactive({ username: '' });

const props = defineProps({
  onLogin: Function
});

const handleSubmit = () => {
  errors.username = '';
  if (!username.value) {
    errors.username = '用户名不能为空';
    return;
  }
  loading.value = true;
  props.onLogin({ username: username.value });
};
</script>
```

**输出测试：**
```javascript
import { mount } from '@vue/test-utils';
import { vi } from 'vitest';
import LoginForm from './LoginForm.vue';

describe('LoginForm', () => {
  const mockOnLogin = vi.fn();

  beforeEach(() => {
    mockOnLogin.mockClear();
  });

  it('should render form elements', () => {
    const wrapper = mount(LoginForm, {
      props: { onLogin: mockOnLogin }
    });
    expect(wrapper.find('[data-testid="login-form"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="username"]').exists()).toBe(true);
  });

  it('should show error when username is empty', async () => {
    const wrapper = mount(LoginForm, {
      props: { onLogin: mockOnLogin }
    });

    await wrapper.find('form').trigger('submit.prevent');
    expect(wrapper.find('[data-testid="username-error"]').text()).toBe('用户名不能为空');
  });

  it('should call onLogin with username', async () => {
    const wrapper = mount(LoginForm, {
      props: { onLogin: mockOnLogin }
    });

    await wrapper.find('[data-testid="username"]').setValue('testuser');
    await wrapper.find('form').trigger('submit.prevent');

    expect(mockOnLogin).toHaveBeenCalledWith({ username: 'testuser' });
  });
});
```

---

## 示例 2.3：异步组件测试

**输入代码：**
```vue
<template>
  <div>
    <div v-if="loading" data-testid="loading">加载中...</div>
    <div v-else-if="error" data-testid="error">{{ error.message }}</div>
    <div v-else data-testid="user">{{ user.name }}</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const props = defineProps({
  userId: Number,
  fetchUser: Function
});

const loading = ref(true);
const error = ref(null);
const user = ref(null);

onMounted(async () => {
  try {
    loading.value = true;
    user.value = await props.fetchUser(props.userId);
  } catch (e) {
    error.value = e;
  } finally {
    loading.value = false;
  }
});
</script>
```

**输出测试：**
```javascript
import { mount } from '@vue/test-utils';
import { vi } from 'vitest';
import UserProfile from './UserProfile.vue';

describe('UserProfile', () => {
  const mockUser = { id: 1, name: '张三' };

  it('should show loading initially', () => {
    const fetchUser = vi.fn(() => new Promise(() => {}));
    const wrapper = mount(UserProfile, {
      props: { userId: 1, fetchUser }
    });
    expect(wrapper.find('[data-testid="loading"]').exists()).toBe(true);
  });

  it('should display user after loading', async () => {
    const fetchUser = vi.fn().mockResolvedValue(mockUser);
    const wrapper = mount(UserProfile, {
      props: { userId: 1, fetchUser }
    });

    await wrapper.vm.$nextTick();
    await new Promise(r => setTimeout(r, 0));

    expect(wrapper.find('[data-testid="user"]').text()).toBe('张三');
  });

  it('should display error on failure', async () => {
    const fetchUser = vi.fn().mockRejectedValue(new Error('加载失败'));
    const wrapper = mount(UserProfile, {
      props: { userId: 1, fetchUser }
    });

    await wrapper.vm.$nextTick();
    await new Promise(r => setTimeout(r, 0));

    expect(wrapper.find('[data-testid="error"]').text()).toBe('加载失败');
  });
});
```

---

## 示例 2.4：Vuex/Pinia 状态管理测试

**输入代码：**
```vue
<template>
  <div>
    <span data-testid="count">{{ count }}</span>
    <button @click="store.increment()">+1</button>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from './store';

const store = useStore();
const count = computed(() => store.count);
</script>
```

**输出测试：**
```javascript
import { mount } from '@vue/test-utils';
import { createTestingPinia } from '@pinia/testing';
import Counter from './Counter.vue';

describe('Counter with Pinia', () => {
  const wrapper = mount(Counter, {
    global: {
      plugins: [createTestingPinia()]
    }
  });

  it('should render count from store', () => {
    expect(wrapper.find('[data-testid="count"]').text()).toBe('0');
  });

  it('should increment count', async () => {
    await wrapper.find('button').trigger('click');
    expect(wrapper.find('[data-testid="count"]').text()).toBe('1');
  });
});
```
