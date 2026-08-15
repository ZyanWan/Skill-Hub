
/# Skill Manager

本地技能包可视化管理平台，用于管理 Claude Agent Skills 的源码目录和导入压缩包。支持 AI 问答，可通过自然语言快速查找合适的技能包。

## 功能特性

- **技能树展示** - 扫描 skill-main 目录并以树形结构展示所有技能
- **技能预览** - 在右侧面板展示选中技能的完整内容（SKILL.md + 文件列表）
- **同步状态检测** - 检测每个技能的同步状态并可视化显示
- **Zip 同步** - 支持单个和批量同步技能到 zip 文件
- **INDEX.md 管理** - 解析 INDEX.md 并支持更新操作
- **搜索与筛选** - 支持按名称/描述搜索和按分类/状态筛选
- **删除操作** - 支持删除技能并清理相关文件
- **AI 问答** - 基于 Deepseek API，实时读取 INDEX.md 作为知识源，智能检索推荐技能包
- **可拖动 FAQ 按钮** - 右下角浮动按钮，自由拖动位置，点击展开 AI 聊天窗口

## 技术栈

### 前端
- React 18 + TypeScript
- Vite
- Tailwind CSS + shadcn/ui (Radix UI)
- Zustand
- React Router
- react-markdown (AI 消息渲染)

### 后端
- Node.js 18+
- Fastify
- fs-extra
- archiver
- OpenAI SDK (Deepseek API 兼容)

## 快速开始

### 安装依赖

```bash
cd skill-manager
npm run install:all
```

### 开发模式（前后端同时启动）

先复制项目环境变量模板并填写 Deepseek API Key：

```powershell
Copy-Item .env.example .env
```

```dotenv
DEEPSEEK_API_KEY=你的新_API_KEY
```

再启动应用：

```bash
npm run dev
```

Windows 下也可以直接双击项目根目录的 `start-dev.cmd`。脚本会同时启动前后端，并自动打开浏览器；按 `Ctrl+C` 可停止两个服务。

启动后：
- **前端**：http://localhost:5173（Vite 开发服务器）
- **后端**：http://localhost:3000（Fastify API 服务）

### 构建

```bash
npm run build
```

### 生产运行

```bash
npm start
```

生产模式仅运行后端，前端静态文件由后端服务托管。

## 项目结构

```
skill-manager/
├── frontend/                # React 前端
│   ├── src/
│   │   ├── api/             # API 调用层
│   │   │   ├── client.ts    # 统一 fetchApi
│   │   │   ├── skills.ts    # 技能 API
│   │   │   ├── sync.ts      # 同步 API
│   │   │   └── ai.ts        # AI 问答 API (SSE 流式)
│   │   ├── components/
│   │   │   ├── AI/           # AI 问答组件
│   │   │   ├── Header/       # 顶部导航栏
│   │   │   ├── SkillTree/    # 左侧技能树
│   │   │   ├── SkillPreview/ # 右侧预览面板
│   │   │   ├── ActionBar/    # 底部操作栏
│   │   │   └── ui/           # 通用 UI 组件
│   │   ├── hooks/            # 自定义 hooks
│   │   ├── stores/           # Zustand 状态管理
│   │   └── lib/              # 工具函数
│   └── index.html
│
├── backend/                 # Fastify 后端
│   ├── src/
│   │   ├── routes/           # API 路由
│   │   ├── services/         # 业务逻辑服务
│   │   ├── config.ts         # 配置文件
│   │   └── server.ts         # 服务入口
│   └── package.json
│
├── shared/                  # 共享类型定义
│   └── types.ts
└── package.json
```

## 配置

后端配置位于 `backend/src/config.ts`，可配置：

技能源码、压缩包和回收站路径会根据当前仓库位置自动计算，移动整个仓库后无需修改绝对路径。

- `skillMainPath` - skill-main 目录路径
- `inputZipPath` - input-zip 目录路径
- `indexPath` - INDEX.md 文件路径
- `port` / `host` - 服务器端口和主机
- `deepseekApiKey` - 从项目根目录 `.env` 的 `DEEPSEEK_API_KEY` 读取
- `deepseekBaseUrl` - Deepseek API 地址
- `deepseekModel` - 使用的模型 (默认 deepseek-v4-flash)

`.env` 已被 `.gitignore` 排除，不会作为项目源码提交。未配置密钥时，其余管理功能仍可使用，AI 问答接口会返回 `503 AI_NOT_CONFIGURED`。

## AI 问答功能

启动后右下角出现可拖动的浮动按钮，点击展开聊天窗口。

- 输入自然语言问题，AI 自动从 INDEX.md 检索相关技能包并推荐
- 支持 SSE 流式输出，逐字显示回答
- 每次请求实时读取 INDEX.md，文件变更自动生效
- 支持 Markdown 格式渲染（标题、列表、代码块等）

## API 文档

详见 [AGENTS.md](./AGENTS.md)

## License

MIT
