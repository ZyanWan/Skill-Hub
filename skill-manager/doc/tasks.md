# Tasks

## Phase 1: 项目初始化

- [ ] Task 1.1: 创建项目根目录结构
  - [ ] 创建根 `package.json`（启动脚本）
  - [ ] 创建 `shared/types.ts`（共享类型定义）

- [ ] Task 1.2: 初始化前端项目
  - [ ] 创建 `frontend/` 目录
  - [ ] 使用 Vite 初始化 React + TypeScript 项目
  - [ ] 安装 Tailwind CSS 并配置
  - [ ] 安装 shadcn/ui 并初始化
  - [ ] 安装 Zustand、react-markdown、prism-react-renderer
  - [ ] 配置 `vite.config.ts`（代理后端 API）

- [ ] Task 1.3: 初始化后端项目
  - [ ] 创建 `backend/` 目录
  - [ ] 创建 `package.json`（Fastify、fs-extra、archiver、marked）
  - [ ] 创建 `tsconfig.json`
  - [ ] 创建 `src/config.ts`（路径配置）
  - [ ] 创建 `server.ts`（Fastify 入口）

## Phase 2: 后端核心服务

- [ ] Task 2.1: 实现目录扫描服务
  - [ ] 创建 `src/services/scanner.ts`
  - [ ] 实现 `scanSkillMain()` 函数（扫描 skill-main 目录）
  - [ ] 实现 `scanSkillDirectory()` 函数（扫描单个技能目录）
  - [ ] 实现 `extractCategory()` 函数（从路径提取分类）

- [ ] Task 2.2: 实现同步状态服务
  - [ ] 创建 `src/services/syncer.ts`
  - [ ] 实现 `checkSyncStatus()` 函数（对比时间戳）
  - [ ] 实现 `getAllSyncStatus()` 函数（获取所有技能状态）

- [ ] Task 2.3: 实现 Zip 生成服务
  - [ ] 创建 `src/services/zipper.ts`
  - [ ] 实现 `createZip()` 函数（使用 archiver 流式压缩）
  - [ ] 实现 `syncSkill()` 函数（单个技能同步）
  - [ ] 实现 `batchSync()` 函数（批量同步）

- [ ] Task 2.4: 实现 INDEX 解析服务
  - [ ] 创建 `src/services/parser.ts`
  - [ ] 实现 `parseIndexMd()` 函数（解析 INDEX.md 表格）
  - [ ] 实现 `addSkillToIndex()` 函数（添加记录）
  - [ ] 实现 `removeSkillFromIndex()` 函数（删除记录）

## Phase 3: 后端 API 路由

- [ ] Task 3.1: 实现技能列表 API
  - [ ] 创建 `src/routes/skills.ts`
  - [ ] 实现 `GET /api/skills`（获取技能列表）
  - [ ] 实现 `GET /api/skills/:path`（获取技能详情）
  - [ ] 实现 `GET /api/skills/:path/files`（获取文件列表）
  - [ ] 实现 `GET /api/skills/:path/file/:filename`（获取文件内容）

- [ ] Task 3.2: 实现同步 API
  - [ ] 创建 `src/routes/sync.ts`
  - [ ] 实现 `POST /api/sync`（单个同步）
  - [ ] 实现 `POST /api/sync/batch`（批量同步）
  - [ ] 实现 `GET /api/sync/status`（获取同步状态）

- [ ] Task 3.3: 实现 INDEX API
  - [ ] 创建 `src/routes/index.ts`
  - [ ] 实现 `POST /api/index/update`（更新 INDEX.md）

- [ ] Task 3.4: 实现分类和搜索 API
  - [ ] 实现 `GET /api/categories`（获取分类列表）
  - [ ] 实现 `GET /api/search`（搜索技能）

- [ ] Task 3.5: 实现删除和移动 API
  - [ ] 实现 `DELETE /api/skills/:path`（删除技能）
  - [ ] 实现 `PATCH /api/skills/:path`（移动/重命名）

## Phase 4: 前端基础布局

- [ ] Task 4.1: 实现主布局组件
  - [ ] 创建 `App.tsx`（主布局结构）
  - [ ] 创建 `components/Header/`（顶部区域）
  - [ ] 创建 `components/SkillTree/`（左侧树区域）
  - [ ] 创建 `components/SkillPreview/`（右侧预览区域）
  - [ ] 创建 `components/ActionBar/`（底部操作栏）

- [ ] Task 4.2: 实现基础 UI 组件
  - [ ] 安装 shadcn/ui 基础组件（Button、Input、Select、Dialog）
  - [ ] 创建 `components/ui/LoadingSpinner.tsx`
  - [ ] 创建 `components/ui/EmptyState.tsx`
  - [ ] 创建 `components/ui/StatusBadge.tsx`（同步状态徽章）

## Phase 5: 前端核心功能

- [ ] Task 5.1: 实现技能树组件
  - [ ] 创建 `components/SkillTree/SkillTree.tsx`（主组件）
  - [ ] 创建 `components/SkillTree/TreeCategory.tsx`（分类节点）
  - [ ] 创建 `components/SkillTree/TreeSkill.tsx`（技能节点）
  - [ ] 实现折叠/展开交互
  - [ ] 实现选中状态管理

- [ ] Task 5.2: 实现预览面板组件
  - [ ] 创建 `components/SkillPreview/SkillPreview.tsx`（主组件）
  - [ ] 创建 `components/SkillPreview/PreviewHeader.tsx`（技能信息头部）
  - [ ] 创建 `components/SkillPreview/FileList.tsx`（文件列表）
  - [ ] 创建 `components/SkillPreview/ContentPreview.tsx`（内容渲染）
  - [ ] 创建 `components/SkillPreview/MarkdownPreview.tsx`（Markdown 渲染）
  - [ ] 创建 `components/SkillPreview/CodePreview.tsx`（代码高亮）

- [ ] Task 5.3: 实现搜索和筛选
  - [ ] 创建 `components/Header/SearchBar.tsx`（搜索输入）
  - [ ] 创建 `components/Header/CategoryFilter.tsx`（分类下拉）
  - [ ] 创建 `components/Header/StatusFilter.tsx`（状态下拉）
  - [ ] 实现搜索/筛选状态管理（Zustand）

- [ ] Task 5.4: 实现同步功能
  - [ ] 创建 `components/Header/GlobalSyncButton.tsx`（全局同步）
  - [ ] 实现同步按钮交互
  - [ ] 实现同步进度反馈
  - [ ] 更新同步状态显示

- [ ] Task 5.5: 实现批量操作
  - [ ] 创建 `components/ActionBar/SelectionInfo.tsx`（选中信息）
  - [ ] 创建 `components/ActionBar/BatchActions.tsx`（批量操作按钮）
  - [ ] 实现多选交互（Ctrl+点击、Shift+点击）

- [ ] Task 5.6: 实现删除功能
  - [ ] 创建 `components/Dialogs/DeleteDialog.tsx`（删除确认对话框）
  - [ ] 实现删除交互流程

## Phase 6: 状态管理

- [ ] Task 6.1: 创建 Zustand stores
  - [ ] 创建 `stores/skillsStore.ts`（技能列表、筛选状态）
  - [ ] 创建 `stores/previewStore.ts`（当前预览内容）
  - [ ] 创建 `stores/syncStore.ts`（同步状态）

- [ ] Task 6.2: 创建 API 调用层
  - [ ] 创建 `api/skills.ts`（技能相关 API）
  - [ ] 创建 `api/sync.ts`（同步相关 API）

## Phase 7: 主题与样式

- [ ] Task 7.1: 实现主题切换
  - [ ] 创建 `components/Header/ThemeToggle.tsx`
  - [ ] 配置 Tailwind dark 模式
  - [ ] 实现主题状态持久化

- [ ] Task 7.2: 完善样式细节
  - [ ] 调整布局间距
  - [ ] 优化状态指示器样式
  - [ ] 确保简约风格（无 emoji）

## Phase 8: 集成测试

- [ ] Task 8.1: 功能验证
  - [ ] 测试技能列表加载
  - [ ] 测试技能预览切换
  - [ ] 测试同步功能
  - [ ] 测试搜索筛选
  - [ ] 测试删除功能

- [ ] Task 8.2: 边界情况处理
  - [ ] 处理路径不存在情况
  - [ ] 处理大文件预览
  - [ ] 处理同步失败情况

# Task Dependencies

- Task 1.2, 1.3 可并行执行（前端和后端初始化）
- Task 2.1-2.4 可并行执行（四个服务层）
- Task 3.1-3.5 依赖 Task 2.1-2.4（路由依赖服务）
- Task 4.1, 4.2 可并行执行（布局和 UI 组件）
- Task 5.1-5.6 依赖 Task 4.1, 4.2, Task 3.1-3.5（功能依赖布局和 API）
- Task 6.1, 6.2 可并行执行，依赖 Task 3.1-3.5
- Task 7.1, 7.2 依赖 Task 4.1, 4.2
- Task 8.1, 8.2 依赖所有前置任务