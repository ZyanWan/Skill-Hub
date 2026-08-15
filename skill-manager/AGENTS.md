# Skill Manager 开发指南

## 项目概述

Skill Manager 是一个本地技能包可视化管理平台，用于管理 Claude Agent Skills 的源码目录和导入压缩包。支持 AI 问答功能，用户可通过自然语言快速查找合适的技能包。

## 技术架构

### 前端
- **框架**: React 18 + TypeScript
- **构建**: Vite
- **样式**: Tailwind CSS + shadcn/ui (Radix UI ScrollArea)
- **状态**: Zustand
- **路由**: React Router
- **AI**: react-markdown (Markdown 渲染)

### 后端
- **运行时**: Node.js 18+
- **框架**: Fastify
- **文件系统**: fs-extra
- **压缩**: archiver
- **AI**: Deepseek API (OpenAI 兼容格式, openai SDK)

## 目录结构

```
skill-manager/
├── frontend/                # React 前端
│   ├── src/
│   │   ├── api/            # API 调用层
│   │   │   ├── client.ts   # 统一 fetchApi 函数
│   │   │   ├── skills.ts   # 技能相关 API
│   │   │   ├── sync.ts     # 同步相关 API
│   │   │   └── ai.ts       # AI 问答 API (SSE 流式)
│   │   ├── components/
│   │   │   ├── AI/          # AI 问答组件
│   │   │   │   ├── DraggableFAQ.tsx   # 可拖动浮动按钮
│   │   │   │   ├── ChatPanel.tsx      # 聊天面板
│   │   │   │   └── ChatMessage.tsx    # 消息气泡 (Markdown)
│   │   │   ├── Header/      # 顶部导航栏
│   │   │   ├── SkillTree/   # 左侧技能树
│   │   │   ├── SkillPreview/# 右侧预览面板
│   │   │   ├── ActionBar/   # 底部操作栏
│   │   │   ├── Dialogs/     # 弹窗组件
│   │   │   └── ui/          # 通用 UI 组件
│   │   ├── hooks/
│   │   │   ├── useDebounce.ts          # 防抖 hook
│   │   │   └── useRefreshSyncStatus.ts # 同步刷新 hook
│   │   ├── stores/
│   │   │   ├── skillsStore.ts  # 技能列表状态
│   │   │   ├── syncStore.ts    # 同步状态
│   │   │   ├── chatStore.ts    # AI 聊天状态
│   │   │   └── themeStore.ts   # 主题状态
│   │   ├── lib/            # 工具函数
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── vite.config.ts
│   └── package.json
│
├── backend/                 # Fastify 后端
│   ├── src/
│   │   ├── routes/
│   │   │   ├── skills.ts   # 技能 CRUD
│   │   │   ├── sync.ts     # 同步/导出
│   │   │   ├── index.ts    # INDEX.md 操作
│   │   │   ├── search.ts   # 搜索
│   │   │   └── ai.ts       # AI 问答
│   │   ├── services/
│   │   │   ├── scanner.ts  # 目录扫描
│   │   │   ├── parser.ts   # INDEX.md 解析
│   │   │   ├── syncer.ts   # 同步状态检测
│   │   │   ├── zipper.ts   # Zip 创建
│   │   │   └── ai.ts       # Deepseek API + RAG 检索
│   │   ├── config.ts
│   │   └── server.ts
│   └── package.json
│
├── shared/                  # 共享类型定义
│   └── types.ts
│
└── package.json
```

## 核心功能

1. **技能树展示** - 扫描 skill-main 目录并以树形结构展示所有技能
2. **技能预览** - 在右侧面板展示选中技能的完整内容（SKILL.md + 文件列表）
3. **同步状态检测** - 检测每个技能的同步状态并可视化显示
4. **Zip 同步** - 支持单个和批量同步技能到 zip 文件
5. **INDEX.md 管理** - 解析 INDEX.md 并支持更新操作
6. **搜索与筛选** - 支持按名称/描述搜索和按分类/状态筛选
7. **删除操作** - 支持删除技能并清理相关文件
8. **AI 问答** - 基于 Deepseek API + RAG 检索，实时读取 INDEX.md 作为知识源

## API 端点

| 方法 | 路径 | 功能 |
|------|------|------|
| GET | /api/skills | 获取技能列表 |
| GET | /api/skills/:path | 获取技能详情 |
| GET | /api/skills/:path/files | 获取文件列表 |
| GET | /api/skills/:path/file/:filename | 获取文件内容 |
| POST | /api/sync | 同步单个技能 |
| POST | /api/sync/batch | 批量同步 |
| GET | /api/sync/status | 获取同步状态 |
| POST | /api/index/update | 更新 INDEX.md |
| DELETE | /api/skills/:path | 删除技能 |
| PATCH | /api/skills/:path | 移动/重命名 |
| GET | /api/categories | 获取分类列表 |
| GET | /api/search | 全文搜索 |
| GET | /api/ai/skills-index | 获取技能索引 |
| POST | /api/ai/chat | AI 问答（支持 SSE 流式） |
| POST | /api/ai/rebuild-index | 重建技能索引 |

## 开发流程

### 安装依赖
```bash
npm run install:all
```

### 开发模式
```bash
npm run dev
```

### 构建
```bash
npm run build
```

## 配置说明

后端配置位于 `backend/src/config.ts`：

```typescript
const skillManagerPath = path.resolve(__dirname, '../..')
const repositoryPath = path.resolve(skillManagerPath, '..')
const skillMainPath = path.join(repositoryPath, 'skill-main')

const config = {
  skillMainPath,
  inputZipPath: path.join(repositoryPath, 'input-zip'),
  indexPath: path.join(skillMainPath, 'INDEX.md'),
  port: 3000,
  host: 'localhost',

  // Deepseek AI 配置
  deepseekApiKey: process.env.DEEPSEEK_API_KEY?.trim() || '',
  deepseekBaseUrl: 'https://api.deepseek.com',
  deepseekModel: 'deepseek-v4-flash',
}
```

## 组件说明

### UI 组件
- `Button` - 按钮组件
- `Input` - 输入框组件
- `Select` - 选择器组件
- `Dialog` - 对话框组件
- `Badge` - 徽章组件
- `Checkbox` - 复选框组件
- `ScrollArea` - 滚动区域 (Radix UI)
- `Toast` - 全局消息提示

### 功能组件
- `Header` - 顶部导航栏（搜索、筛选、主题切换、同步/导出）
- `StatsBar` - 仪表盘统计（技能总数、已同步、待同步）
- `SkillTree` - 左侧技能树
- `SkillPreview` - 右侧预览面板
- `ActionBar` - 底部操作栏（批量操作）

### AI 组件
- `DraggableFAQ` - 可拖动浮动按钮，点击展开聊天窗口
- `ChatPanel` - 聊天面板（输入框、建议标签、消息列表）
- `ChatMessage` - 消息气泡（支持 Markdown 渲染）

## 状态管理

### skillsStore
- 技能列表
- 选中状态
- 搜索/筛选状态

### syncStore
- 同步状态
- 同步进度

### chatStore
- 聊天消息列表
- 流式输出状态
- 开关状态

### themeStore
- 主题切换（light/dark/system）

## AI 问答实现

### 架构
- **后端**: 读取 INDEX.md → 解析所有技能信息 → 注入 System Prompt → 调用 Deepseek API
- **前端**: 可拖动浮动按钮 → 聊天面板 → SSE 流式接收 → Markdown 渲染

### RAG 策略
- 实时热读 INDEX.md（每次请求重新读取，文件变更自动生效）
- 关键词搜索检索 top 8 匹配技能
- 全量目录作为 System Prompt 注入（AI 看到所有技能）
- 低温度 (0.2) 减少幻觉

### 注意事项
- Deepseek 密钥从项目根目录 `.env` 的 `DEEPSEEK_API_KEY` 读取；密钥不得写入源码或提交到版本库
- 流式传输需要 `X-Accel-Buffering: no` 头以支持 nginx 代理
- INDEX.md 格式变更需同步更新 `parseIndexMd` 函数
