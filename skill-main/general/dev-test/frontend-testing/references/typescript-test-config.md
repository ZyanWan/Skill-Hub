# TypeScript 测试配置模板

> **说明**：本文档提供不同测试框架与 TypeScript 集成时的配置模板。
> 根据步骤 2 检测到的测试框架类型，选择对应的配置模板。

---

## 一、测试框架与 TypeScript 配置矩阵

| 测试框架 | tsconfig.json types 需要 | 类型声明文件 | 配置文件 |
|---------|------------------------|-------------|---------|
| **Vitest** | vitest/globals, vitest/config | vitest.d.ts | vitest.config.ts |
| **Jest** | jest, @types/jest | jest.d.ts | jest.config.js |
| **Playwright** | @playwright/test | - | playwright.config.ts |
| **Cypress** | cypress | - | cypress.config.ts |

---

## 二、Vitest + TypeScript 配置模板

### 2.1 tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,

    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@tests/*": ["tests/*"]
    },

    "types": ["vitest/globals", "@testing-library/jest-dom", "node"]
  },
  "include": ["src", "tests", "tests/vitest.d.ts"]
}
```

### 2.2 vitest.config.ts

```typescript
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    include: ['tests/**/*.test.{ts,tsx}'],
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@tests': path.resolve(__dirname, './tests'),
    },
  },
});
```

### 2.3 tests/vitest.d.ts

```typescript
/// <reference types="vitest/globals" />
/// <reference types="@testing-library/jest-dom" />
```

### 2.4 tests/setup.ts

```typescript
import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

afterEach(() => {
  cleanup();
});

global.IntersectionObserver = vi.fn().mockImplementation(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn(),
}));

global.ResizeObserver = vi.fn().mockImplementation(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn(),
}));

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});
```

---

## 三、Jest + TypeScript 配置模板

### 3.1 tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "node",
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,

    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@tests/*": ["tests/*"]
    },

    "types": ["jest", "@types/jest", "@testing-library/jest-dom", "node"]
  },
  "include": ["src", "tests"]
}
```

### 3.2 jest.config.js

```javascript
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/tests/setup.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@tests/(.*)$': '<rootDir>/tests/$1',
  },
  testMatch: ['**/tests/**/*.test.{ts,tsx}'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
};
```

### 3.3 tests/setup.ts

```typescript
import '@testing-library/jest-dom';

afterEach(() => {
  jest.clearAllMocks();
});
```

---

## 四、Playwright + TypeScript 配置模板

### 4.1 tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,

    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    },

    "types": ["@playwright/test", "node"]
  },
  "include": ["src", "tests"]
}
```

### 4.2 playwright.config.ts

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});
```

---

## 五、Cypress + TypeScript 配置模板

### 5.1 tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,

    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    },

    "types": ["cypress", "node"]
  },
  "include": ["src", "tests", "cypress"]
}
```

### 5.2 cypress.config.ts

```typescript
import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000',
    specPattern: 'tests/e2e/**/*.cy.{ts,tsx}',
    supportFile: 'tests/cypress/support/e2e.ts',
  },
  component: {
    devServer: {
      framework: 'react',
      bundler: 'vite',
    },
  },
});
```

---

## 六、常见配置问题与解决方案

### 问题 1：找不到模块 "@/xxx"

| 原因 | 解决方案 |
|------|---------|
| tsconfig.json 未配置 paths | 添加 `"paths": { "@/*": ["src/*"] }` |

### 问题 2：类型 "Assertion<HTMLElement>" 上不存在属性 "toBeInTheDocument"

| 原因 | 解决方案 |
|------|---------|
| 未引入 @testing-library/jest-dom | 添加 `"@testing-library/jest-dom"` 到 types |

### 问题 3：模块解析失败

| 原因 | 解决方案 |
|------|---------|
| tsconfig.json 与测试框架配置不一致 | 确保 paths 与 vitest/jest 配置中的 alias 保持一致 |

### 问题 4：未使用变量警告

| 原因 | 解决方案 |
|------|---------|
| 防御性导入 | 删除未使用的导入，使用 `import type` 处理纯类型导入 |

---

## 七、快速诊断清单

```
1. ✅ tsconfig.json 是否配置了 paths 路径别名？
2. ✅ tsconfig.json 的 types 是否包含测试框架类型？
3. ✅ tsconfig.json 的 include 是否包含 tests 目录？
4. ✅ 测试框架配置的 alias 与 tsconfig.json 的 paths 是否一致？
5. ✅ 是否存在类型声明文件（vitest.d.ts / jest.d.ts）？
```
