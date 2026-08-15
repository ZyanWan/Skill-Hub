# Skill Manager PRD

> 开发导向产品需求文档，用于指导后续实现

---

## 1. 项目概述

### 1.1 产品定位

**Skill Manager** - 本地技能包可视化管理平台，用于管理 Claude Agent Skills 的源码目录和导入压缩包。

### 1.2 核心目标

解决 Windows 文件管理器无法全局预览 skill 目录结构的问题：
- 无法快速定位目标 skill
- 无法预览 skill 包内部完整内容
- 无法可视化批量操作（同步、删除、移动）

### 1.3 目标用户

- 主要：个人使用
- 潜在：开源给社区（其他 skill 开发者）

### 1.4 核心约束

| 约束 | 说明 |
|------|------|
| 路径解析 | 根据 `skill-manager` 所在位置动态解析同仓库的 `skill-main` 和 `input-zip` |
| 主从关系 | skill-main 是主（源码），input-zip 是从（压缩包） |
| 自动同步 | skill-main 变更 → 自动更新 input-zip |
| 本地运行 | 无云端、无多人协作 |

### 1.5 运行方式

- MVP：localhost Web 服务（端口可配置）
- 后续：可打包为 exe 单文件运行

### 1.6 设计风格

- 简洁简约为主
- 无大量 emoji 装饰
- AI 味不重（避免过度科技感）
- 参考：文件管理器风格，而非 SaaS Dashboard

### 1.7 数据范围

- skill-main：247 个技能（11 个分类）
- input-zip：对应压缩包（用于平台导入）

### 1.8 非目标

- 不做云端同步
- 不做多人协作
- 不做技能编辑器（只预览，不编辑 SKILL.md）
- 不做技能运行环境

### 1.9 成功标准

1. 能在 3 秒内找到目标 skill（搜索/筛选）
2. 能预览 skill 包完整内容（SKILL.md + scripts + references）
3. 能一键同步 skill-main → input-zip
4. 能批量更新 INDEX.md

---

## 2. 技术架构

### 2.1 前端技术栈选型

| 技术 | 选择 | 理由 |
|------|------|------|
| 框架 | React 18 | 生态成熟，组件库丰富 |
| 构建 | Vite | 快速开发体验，HMR高效 |
| 样式 | Tailwind CSS | 简洁、可定制、无预设样式 |
| 组件 | shadcn/ui | 无依赖、可复制、符合简约风格 |
| 状态 | Zustand | 轻量、简单、无Provider |
| 路由 | React Router | 标准方案 |

### 2.2 后端技术栈选型

| 技术 | 选择 | 理由 |
|------|------|------|
| 运行时 | Node.js 18+ | 与前端同语言，开发效率高 |
| 框架 | Fastify | 比 Express 快，内置 JSON Schema |
| 文件系统 | fs-extra | Promise API，递归操作方便 |
| zip生成 | archiver | 流式压缩，支持目录 |
| Markdown解析 | marked | 简单高效 |

### 2.3 目录结构

```
skill-manager/
├── frontend/                # React前端
│   ├── src/
│   │   ├── components/      # UI组件
│   │   │   ├── SkillTree/   # 技能树组件
│   │   │   ├── SkillPreview/# 技能预览组件
│   │   │   ├── SearchBar/   # 搜索栏
│   │   │   └── ActionBar/   # 操作栏
│   │   ├── hooks/           # 自定义hooks
│   │   ├── stores/          # Zustand状态
│   │   ├── api/             # API调用
│   │   └── App.tsx
│   ├── index.html
│   ├── vite.config.ts
│   └── package.json
│
├── backend/                 # Fastify后端
│   ├── src/
│   │   ├── routes/          # API路由
│   │   │   ├── skills.ts    # 技能列表/搜索
│   │   │   ├── preview.ts   # 预览内容
│   │   │   ├── sync.ts      # 同步zip
│   │   │   └── index.ts     # INDEX操作
│   │   ├── services/        # 业务逻辑
│   │   │   ├── scanner.ts   # 目录扫描
│   │   │   ├── zipper.ts    # zip生成
│   │   │   ├── parser.ts    # INDEX解析
│   │   │   └── syncer.ts    # 同步管理
│   │   ├── models/          # 数据模型
│   │   └── config.ts        # 配置（路径等）
│   ├── server.ts
│   └── package.json
│
├── shared/                  # 共享类型定义
│   └── types.ts
│
└── package.json             # 根package（启动脚本）
```

### 2.4 前后端分层架构

```
┌─────────────────────────────────────────────────────────┐
│                      Frontend (React)                    │
├─────────────────────────────────────────────────────────┤
│  UI Layer                                                │
│  ├── SkillTree (左侧树形目录)                             │
│  ├── SkillPreview (右侧预览面板)                          │
│  ├── SearchBar (顶部搜索)                                 │
│  └── ActionBar (底部操作栏)                               │
├─────────────────────────────────────────────────────────┤
│  State Layer (Zustand)                                   │
│  ├── skillsStore (技能列表+筛选状态)                      │
│  ├── previewStore (当前预览内容)                          │
│  └── syncStore (同步状态)                                 │
├─────────────────────────────────────────────────────────┤
│  API Layer                                               │
│  ├── GET /api/skills        → 获取技能列表                │
│  ├── GET /api/skills/:path  → 预览技能内容                │
│  ├── POST /api/sync         → 同步生成zip                 │
│  ├── POST /api/index/update → 更新INDEX.md               │
│  └── DELETE /api/skills/:path → 删除技能                  │
└─────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────┐
│                     Backend (Fastify)                    │
├─────────────────────────────────────────────────────────┤
│  Routes Layer                                            │
│  ├── skills.ts (列表/搜索/筛选)                           │
│  ├── preview.ts (读取文件内容)                            │
│  ├── sync.ts (zip生成)                                    │
│  └── index.ts (INDEX解析/更新)                            │
├─────────────────────────────────────────────────────────┤
│  Services Layer                                          │
│  ├── ScannerService (扫描skill-main目录)                  │
│  ├── ZipperService (生成zip到input-zip)                   │
│  ├── ParserService (解析INDEX.md)                         │
│  └── SyncerService (对比两目录状态)                        │
├─────────────────────────────────────────────────────────┤
│  File System                                             │
│  ├── D:\...\skill-main\     (源码目录)                    │
│  └── D:\...\input-zip\      (压缩包目录)                  │
└─────────────────────────────────────────────────────────┘
```

### 2.5 本地文件系统访问方式

- 后端直接使用 `fs-extra` 读写本地文件
- 无需数据库，数据源就是文件系统
- 路径配置在 `backend/src/config.ts`

```typescript
const skillManagerPath = path.resolve(__dirname, '../..')
const repositoryPath = path.resolve(skillManagerPath, '..')
const skillMainPath = path.join(repositoryPath, 'skill-main')

const config = {
  skillMainPath,
  inputZipPath: path.join(repositoryPath, 'input-zip'),
  indexPath: path.join(skillMainPath, 'INDEX.md')
}
```

### 2.6 zip文件生成方案

使用 `archiver` 库流式压缩：

```typescript
import archiver from 'archiver'
import fs from 'fs-extra'

async function createZip(sourcePath: string, targetPath: string) {
  const output = fs.createWriteStream(targetPath)
  const archive = archiver('zip', { zlib: { level: 9 } })
  
  archive.pipe(output)
  archive.directory(sourcePath, false)
  await archive.finalize()
}
```

### 2.7 INDEX.md解析方案

使用 `marked` 解析Markdown表格：

```typescript
import { marked } from 'marked'

interface SkillEntry {
  name: string
  path: string
  description: string
  category: string
}

async function parseIndex(indexPath: string): Promise<SkillEntry[]> {
  const content = await fs.readFile(indexPath, 'utf-8')
  const tokens = marked.lexer(content)
  // 解析表格token，提取技能列表
}
```

### 2.8 状态管理方案

使用 Zustand，轻量无Provider：

```typescript
interface SkillsState {
  skills: Skill[]
  filteredSkills: Skill[]
  selectedSkill: Skill | null
  searchQuery: string
  categoryFilter: string | null
  syncStatus: Record<string, 'synced' | 'pending' | 'missing'>
  
  setSearchQuery: (query: string) => void
  setCategoryFilter: (category: string | null) => void
  selectSkill: (skill: Skill) => void
  syncSkill: (skillPath: string) => void
}
```

### 2.9 构建打包方案

| 阶段 | 方案 |
|------|------|
| 开发 | Vite dev server + Fastify (concurrently) |
| 生产 | Vite build → static files，Fastify serve |
| exe | Tauri（Rust后端，比Electron轻量） |

### 2.10 exe打包方案（后续迭代）

推荐 Tauri：
- 打包体积小（~10MB vs Electron ~150MB）
- 使用系统WebView，无额外Chromium
- Rust后端可直接访问文件系统
- 配置简单，支持Windows/macOS/Linux

---

## 3. 数据模型

### 3.1 Skill基础数据结构

```typescript
interface Skill {
  name: string           // 技能名称，如 "resume-ats-optimizer"
  path: string           // 相对路径，如 "career/job-search/resume-ats-optimizer"
  fullPath: string       // 绝对路径
  category: Category     // 所属分类
  description: string    // 从INDEX.md提取的描述
  hasZip: boolean        // 是否已生成zip
  zipPath: string | null // zip文件路径（如果有）
}
```

### 3.2 Skill完整数据结构（预览时使用）

```typescript
interface SkillDetail extends Skill {
  skillMdContent: string       // SKILL.md完整内容
  skillMdMeta: SkillMdMeta     // YAML frontmatter解析结果
  files: SkillFile[]           // 目录下所有文件
  directories: string[]        // 子目录列表
  totalSize: number            // 总大小（字节）
  lastModified: Date           // 最后修改时间
}

interface SkillMdMeta {
  name: string
  description: string
  // 其他frontmatter字段
}
```

### 3.3 目录树节点结构

```typescript
interface TreeNode {
  id: string                    // 唯一标识
  name: string                  // 显示名称
  type: 'category' | 'skill'    // 节点类型
  path: string                  // 相对路径
  children: TreeNode[]          // 子节点（分类有子节点）
  skill?: Skill                 // 如果是skill节点，附带技能数据
  expanded?: boolean            // UI状态：是否展开
}
```

### 3.4 同步状态枚举

```typescript
type SyncStatus = 
  | 'synced'    // skill-main和input-zip都有，且zip是最新的
  | 'pending'   // skill-main有，input-zip缺失或过期
  | 'missing'   // skill-main有，input-zip完全没有
  | 'error'     // 同步失败（权限、路径等问题）

interface SyncState {
  skillPath: string
  status: SyncStatus
  zipExists: boolean
  zipModifiedTime: Date | null
  skillModifiedTime: Date
  lastSyncTime: Date | null
}
```

### 3.5 INDEX.md表格行结构

```typescript
interface IndexEntry {
  name: string              // 技能名称（链接文本）
  link: string              // Markdown链接路径
  description: string       // 描述文本
  category: string          // 所属分类（从表格标题推断）
  lineNumber: number        // 在INDEX.md中的行号（用于更新）
}

interface IndexCategory {
  name: string              // 分类名称
  slug: string              // URL slug
  description: string       // 分类说明
  skills: IndexEntry[]      // 该分类下的技能
}
```

### 3.6 预览内容结构

```typescript
interface PreviewContent {
  skill: SkillDetail
  activeFile: string        // 当前查看的文件路径
  activeContent: string     // 当前文件内容
  contentType: 'markdown' | 'code' | 'text' | 'binary'
  language?: string         // 代码语言（用于高亮）
}
```

### 3.7 文件元数据结构

```typescript
interface SkillFile {
  name: string              // 文件名
  path: string              // 相对路径
  fullPath: string          // 绝对路径
  type: FileType            // 文件类型
  size: number              // 大小（字节）
  modifiedTime: Date        // 修改时间
  isBinary: boolean         // 是否二进制文件
}

type FileType = 
  | 'skill-md'              // SKILL.md
  | 'markdown'              // 其他.md文件
  | 'script'                // .py/.js/.mjs等脚本
  | 'reference'             // references目录下的文档
  | 'config'                // 配置文件
  | 'binary'                // 图片、字体等二进制
  | 'other'                 // 其他
```

### 3.8 分类枚举

```typescript
const CATEGORIES = [
  'office-files',
  'design',
  'audio-video',
  'search',
  'writing',
  'dev-test',
  'skill-dev',
  'ai-engineering',
  'marketing',
  'pm',
  'job-search'
] as const

type Category = typeof CATEGORIES[number]

const CATEGORY_LABELS: Record<Category, string> = {
  'office-files': 'Office Files 文档处理',
  'design': 'Design 视觉设计',
  'audio-video': 'Audio/Video 音视频',
  'search': 'Search 信息搜索',
  'writing': 'Writing 写作研究',
  'dev-test': 'Dev & Testing 开发测试',
  'skill-dev': 'Skill Development 技能开发',
  'ai-engineering': 'AI Engineering AI工程',
  'marketing': 'Marketing 市场营销',
  'pm': 'Product Manager 产品经理',
  'job-search': 'Job Search 求职技能'
}
```

### 3.9 操作日志结构

```typescript
interface OperationLog {
  id: string
  type: 'sync' | 'delete' | 'move' | 'rename' | 'index-update'
  skillPath: string
  timestamp: Date
  status: 'success' | 'failed' | 'pending'
  details: string           // 操作详情
  error?: string            // 如果失败，错误信息
}

interface LogStore {
  logs: OperationLog[]
  addLog: (log: OperationLog) => void
  clearLogs: () => void
}
```

### 3.10 配置数据结构

```typescript
interface AppConfig {
  // 路径配置
  skillMainPath: string
  inputZipPath: string
  indexPath: string
  
  // 服务配置
  port: number              // 默认3000
  host: string              // 默认localhost
  
  // UI配置
  theme: 'light' | 'dark' | 'system'
  sidebarWidth: number      // 默认280
  
  // 同步配置
  autoSync: boolean         // 是否自动同步
  syncInterval: number      // 自动同步间隔（毫秒）
}

const DEFAULT_CONFIG: AppConfig = {
  skillMainPath: path.join(repositoryPath, 'skill-main'),
  inputZipPath: path.join(repositoryPath, 'input-zip'),
  indexPath: path.join(repositoryPath, 'skill-main', 'INDEX.md'),
  port: 3000,
  host: 'localhost',
  theme: 'system',
  sidebarWidth: 280,
  autoSync: false,
  syncInterval: 0
}

---

## 4. API设计

### 4.1 API总览

| 方法 | 路径 | 功能 |
|------|------|------|
| GET | /api/skills | 获取技能列表 |
| GET | /api/skills/:path | 获取技能详情 |
| GET | /api/skills/:path/files | 获取文件列表 |
| GET | /api/skills/:path/file/:filename | 获取文件内容 |
| POST | /api/sync | 同步单个技能 |
| POST | /api/sync/batch | 批量同步 |
| GET | /api/sync/status | 获取同步状态 |
| POST | /api/index/update | 更新INDEX.md |
| DELETE | /api/skills/:path | 删除技能 |
| PATCH | /api/skills/:path | 移动/重命名 |
| GET | /api/categories | 获取分类列表 |
| GET | /api/config | 获取配置 |
| PUT | /api/config | 更新配置 |
| GET | /api/search | 全文搜索 |

### 4.2 GET /api/skills - 获取技能列表

**请求参数**：
```typescript
interface GetSkillsQuery {
  category?: Category       // 按分类筛选
  search?: string           // 搜索关键词
  syncStatus?: SyncStatus   // 按同步状态筛选
  hasZip?: boolean          // 是否有zip
}
```

**响应**：
```typescript
interface GetSkillsResponse {
  total: number
  skills: Skill[]
  categories: {
    name: Category
    count: number
  }[]
}
```

**示例**：
```
GET /api/skills?category=job-search&search=resume
→ 返回 job-search 分类下包含 "resume" 的技能列表
```

### 4.3 GET /api/skills/:path - 获取技能详情

**路径参数**：`path` = 技能相对路径，如 `career/job-search/resume-ats-optimizer`

**响应**：
```typescript
interface GetSkillDetailResponse {
  skill: SkillDetail
  syncStatus: SyncState
}
```

**示例**：
```
GET /api/skills/career/job-search/resume-ats-optimizer
→ 返回 resume-ats-optimizer 的完整详情（SKILL.md内容、文件列表等）
```

### 4.4 GET /api/skills/:path/files - 获取文件列表

**响应**：
```typescript
interface GetFilesResponse {
  files: SkillFile[]
  directories: string[]
  totalSize: number
}
```

**示例**：
```
GET /api/skills/general/search/last30days/files
→ 返回 last30days 技能的所有文件：
  - SKILL.md
  - scripts/last30days.py
  - scripts/lib/reddit.py
  - scripts/lib/xurl_x.py
  - references/save-html-brief.md
```

### 4.5 GET /api/skills/:path/file/:filename - 获取文件内容

**路径参数**：`filename` = 文件相对路径，如 `scripts/lib/reddit.py`

**响应**：
```typescript
interface GetFileContentResponse {
  content: string           // 文件内容
  contentType: 'markdown' | 'code' | 'text' | 'binary'
  language?: string         // 代码语言（python/javascript等）
  size: number
}
```

**示例**：
```
GET /api/skills/general/search/last30days/file/scripts/lib/reddit.py
→ 返回 reddit.py 的完整代码内容，contentType='code', language='python'
```

### 4.6 POST /api/sync - 同步单个技能

**请求体**：
```typescript
interface SyncRequest {
  path: string              // 技能路径
  force?: boolean           // 强制重新生成（即使已有zip）
}
```

**响应**：
```typescript
interface SyncResponse {
  success: boolean
  zipPath: string           // 生成的zip路径
  size: number              // zip大小
  duration: number          // 耗时（毫秒）
  error?: string
}
```

**示例**：
```
POST /api/sync { "path": "career/job-search/resume-ats-optimizer" }
→ 在 input-zip/career/job-search/ 生成 resume-ats-optimizer.zip
```

### 4.7 POST /api/sync/batch - 批量同步

**请求体**：
```typescript
interface BatchSyncRequest {
  paths: string[]           // 技能路径数组
  status?: SyncStatus       // 按状态筛选（如只同步 'missing'）
}
```

**响应**：
```typescript
interface BatchSyncResponse {
  total: number
  success: number
  failed: number
  results: {
    path: string
    success: boolean
    error?: string
  }[]
}
```

**示例**：
```
POST /api/sync/batch { "status": "missing" }
→ 同步所有缺失zip的技能（如新增的20个job-search技能）
```

### 4.8 GET /api/sync/status - 获取同步状态

**响应**：
```typescript
interface SyncStatusResponse {
  totalSkills: number       // skill-main中的技能总数（247）
  synced: number            // 已同步数量
  pending: number           // 待同步数量
  missing: number           // 缺失zip数量
  error: number             // 同步失败数量
  details: SyncState[]
}
```

### 4.9 POST /api/index/update - 更新INDEX.md

**请求体**：
```typescript
interface UpdateIndexRequest {
  action: 'add' | 'remove' | 'update'
  skill?: IndexEntry        // 新增/更新时提供
  removePath?: string       // 删除时提供路径
  category?: string         // 目标分类
}
```

**响应**：
```typescript
interface UpdateIndexResponse {
  success: boolean
  indexPath: string
  backupPath: string        // 备份文件路径（安全措施）
  error?: string
}
```

**示例**：
```
POST /api/index/update {
  "action": "add",
  "skill": {
    "name": "new-skill",
    "link": "./career/job-search/new-skill.zip",
    "description": "新技能描述"
  },
  "category": "job-search"
}
→ 在INDEX.md的Job Search分类表格中添加新行
```

### 4.10 DELETE /api/skills/:path - 删除技能

**请求参数**：
```typescript
interface DeleteSkillQuery {
  deleteZip?: boolean       // 是否同时删除zip（默认true）
  updateIndex?: boolean     // 是否更新INDEX.md（默认true）
}
```

**响应**：
```typescript
interface DeleteSkillResponse {
  success: boolean
  deletedFiles: string[]    // 删除的文件列表
  deletedZip: boolean
  indexUpdated: boolean
  error?: string
}
```

**示例**：
```
DELETE /api/skills/career/job-search/old-skill?deleteZip=true&updateIndex=true
→ 删除 skill-main 和 input-zip 中的 old-skill，并更新INDEX.md
```

### 4.11 PATCH /api/skills/:path - 移动/重命名

**请求体**：
```typescript
interface PatchSkillRequest {
  action: 'move' | 'rename'
  newPath?: string          // 移动目标路径
  newName?: string          // 新名称
  updateZip?: boolean       // 是否同步更新zip
  updateIndex?: boolean     // 是否更新INDEX.md
}
```

**响应**：
```typescript
interface PatchSkillResponse {
  success: boolean
  oldPath: string
  newPath: string
  zipUpdated: boolean
  indexUpdated: boolean
  error?: string
}
```

**示例**：
```
PATCH /api/skills/career/job-search/resume-ats-optimizer {
  "action": "rename",
  "newName": "ats-optimizer",
  "updateZip": true
}
→ 重命名为 ats-optimizer，更新zip文件名
```

### 4.12 GET /api/categories - 获取分类列表

**响应**：
```typescript
interface GetCategoriesResponse {
  categories: {
    id: Category
    label: string           // 中文标签
    path: string            // 目录路径
    count: number           // 技能数量
  }[]
  total: number             // 总技能数（247）
}
```

**示例数据**（基于实际目录）：
```json
{
  "categories": [
    { "id": "office-files", "label": "Office Files 文档处理", "path": "general/office-files", "count": 4 },
    { "id": "design", "label": "Design 视觉设计", "path": "general/design", "count": 16 },
    { "id": "audio-video", "label": "Audio/Video 音视频", "path": "general/AV", "count": 3 },
    { "id": "search", "label": "Search 信息搜索", "path": "general/search", "count": 22 },
    { "id": "writing", "label": "Writing 写作研究", "path": "general/writing", "count": 7 },
    { "id": "dev-test", "label": "Dev & Testing 开发测试", "path": "general/dev-test", "count": 8 },
    { "id": "skill-dev", "label": "Skill Development 技能开发", "path": "general/skill-dev", "count": 2 },
    { "id": "ai-engineering", "label": "AI Engineering AI工程", "path": "career/ai-engineering", "count": 82 },
    { "id": "marketing", "label": "Marketing 市场营销", "path": "career/marketing", "count": 38 },
    { "id": "pm", "label": "Product Manager 产品经理", "path": "career/PM", "count": 45 },
    { "id": "job-search", "label": "Job Search 求职技能", "path": "career/job-search", "count": 20 }
  ],
  "total": 247
}
```

### 4.13 GET /api/config - 获取配置

**响应**：
```typescript
interface GetConfigResponse {
  config: AppConfig
}
```

### 4.14 PUT /api/config - 更新配置

**请求体**：
```typescript
interface UpdateConfigRequest {
  config: Partial<AppConfig>  // 只更新部分字段
}
```

**响应**：
```typescript
interface UpdateConfigResponse {
  success: boolean
  config: AppConfig           // 更新后的完整配置
}
```

### 4.15 GET /api/search - 全文搜索

**请求参数**：
```typescript
interface SearchQuery {
  q: string                  // 搜索关键词
  scope?: 'name' | 'description' | 'content' | 'all'  // 搜索范围
  category?: Category        // 限定分类
}
```

**响应**：
```typescript
interface SearchResponse {
  query: string
  total: number
  results: {
    skill: Skill
    matches: {
      field: string          // 匹配字段（name/description/content）
      snippet: string        // 匹配片段
      lineNumber?: number    // 行号（如果是内容搜索）
    }[]
  }[]
}
```

**示例**：
```
GET /api/search?q=ATS&scope=all
→ 搜索所有技能中包含"ATS"的，返回：
  - resume-ats-optimizer（名称匹配）
  - resume-tailor（描述中提到ATS）
  - tech-resume-optimizer（SKILL.md内容中提到ATS）
```

### 4.16 错误响应格式

**统一错误格式**：
```typescript
interface ErrorResponse {
  error: {
    code: string             // 错误代码
    message: string          // 错误消息
    details?: string         // 详细信息
  }
  statusCode: number
}
```

**错误代码定义**：
```typescript
const ERROR_CODES = {
  'SKILL_NOT_FOUND': 404,      // 技能不存在
  'FILE_NOT_FOUND': 404,       // 文件不存在
  'SYNC_FAILED': 500,          // 同步失败
  'DELETE_FAILED': 500,        // 删除失败
  'INDEX_PARSE_ERROR': 500,    // INDEX解析失败
  'PATH_INVALID': 400,         // 路径无效
  'PERMISSION_DENIED': 403,    // 权限不足
  'CONFIG_INVALID': 400,       // 配置无效
}
```

**示例错误响应**：
```json
{
  "error": {
    "code": "SKILL_NOT_FOUND",
    "message": "技能不存在",
    "details": "路径 'career/job-search/nonexistent-skill' 未找到"
  },
  "statusCode": 404
}

---

## 5. 界面设计

### 5.1 整体布局

采用经典文件管理器布局：左右分栏

```
┌────────────────────────────────────────────────────────────────────┐
│  [搜索栏]  [分类筛选]  [主题切换]  [全局同步按钮]                     │  ← Header (60px)
├────────────────────────────────────────────────────────────────────┤
│                    │                                                 │
│   技能树           │              预览面板                           │
│   (分类+技能)      │              (文件列表+内容)                     │
│                    │                                                 │
│   280px            │              flex                               │
│                    │                                                 │
│                    │                                                 │
│                    │                                                 │
│                    │                                                 │
│                    │                                                 │
│                    │                                                 │
├────────────────────────────────────────────────────────────────────┤
│  [选中: 3个技能]  [同步选中]  [删除选中]  [导出选中zip]               │  ← ActionBar (48px)
└────────────────────────────────────────────────────────────────────┘
```

### 5.2 顶部区域（Header）

```
┌─────────────────────────────────────────────────────────────────────┐
│  [搜索技能名称或描述...]  [分类: 全部 ▼]  [状态: 全部 ▼]  [主题]  [同步全部]
└─────────────────────────────────────────────────────────────────────┘
```

**组件**：
- SearchBar：搜索输入框，实时过滤
- CategoryFilter：分类下拉选择
- StatusFilter：同步状态下拉选择
- ThemeToggle：主题切换按钮
- GlobalSyncButton：一键同步所有缺失zip

### 5.3 左侧技能树组件（SkillTree）

```
┌─────────────────────┐
│ [+] Office Files (4)│  ← 分类节点
│   ├─ docx           │
│   ├─ pdf            │
│   ├─ pptx           │
│   └─ xlsx           │
│                     │
│ [+] Design (16)     │
│   ├─ pencil-design  │
│   ├─ frontend-design│
│   └─ ...            │
│                     │
│ [+] Search (22)     │
│   ├─ last30days  ● │  ● 绿色=已同步
│   ├─ deep-info   ○ │  ○ 黄色=待同步
│   └─ ...            │
│                     │
│ [+] Job Search (20) │
│   ├─ resume-ats  ● │
│   ├─ interview   ● │
│   └─ ...            │
└─────────────────────┘
```

**交互**：
- 点击分类：展开/折叠
- 点击技能：右侧显示预览
- 右键技能：上下文菜单（同步/删除/重命名）
- 多选：Ctrl+点击 或 Shift+点击

**同步状态颜色**：
- 绿色圆点：已同步（zip存在且最新）
- 黄色圆点：待同步（zip过期或缺失）
- 红色圆点：同步失败

### 5.4 右侧预览面板（SkillPreview）

```
┌─────────────────────────────────────────────────────────────────────┐
│  resume-ats-optimizer                          [同步] [删除] [导出]   │
│  分类: Job Search | 状态: 已同步(绿) | 大小: 12KB                    │
├─────────────────────────────────────────────────────────────────────┤
│  文件列表                                                            │
│  ┌─────────────────────────────────────────────────────────────────┐│
│  │ SKILL.md           (2.1KB)  ← 当前查看                          ││
│  │ references/        (目录)                                      ││
│  │   └─ usage.md      (1.5KB)                                     ││
│  └─────────────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────────────┤
│  内容预览                                                            │
│  ┌─────────────────────────────────────────────────────────────────┐│
│  │ ---                                                             ││
│  │ name: resume-ats-optimizer                                      ││
│  │ description: ATS（申请人跟踪系统）优化...                        ││
│  │ ---                                                             ││
│  │                                                                 ││
│  │ ## 功能说明                                                     ││
│  │                                                                 ││
│  │ 检查ATS兼容性、分析关键词匹配度...                               ││
│  │                                                                 ││
│  └─────────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────────┘
```

**组件**：
- SkillHeader：技能名称、分类、状态、操作按钮
- FileList：文件树，点击切换预览内容
- ContentPreview：Markdown渲染或代码高亮

### 5.5 底部操作栏（ActionBar）

```
┌─────────────────────────────────────────────────────────────────────┐
│  已选中: 3个技能  |  [同步选中]  [删除选中]  [导出zip]  [取消选择]     │
└─────────────────────────────────────────────────────────────────────┘
```

**功能**：
- 显示选中数量
- 批量同步按钮
- 批量删除按钮
- 批量导出zip按钮
- 取消选择按钮

### 5.6 同步状态指示器

**颜色定义**：
```typescript
const SYNC_COLORS = {
  synced: {
    light: '#22c55e',    // green-500
    dark: '#16a34a'      // green-600
  },
  pending: {
    light: '#eab308',    // yellow-500
    dark: '#ca8a04'      // yellow-600
  },
  missing: {
    light: '#f97316',    // orange-500
    dark: '#ea580c'      // orange-600
  },
  error: {
    light: '#ef4444',    // red-500
    dark: '#dc2626'      // red-600
  }
}
```

**显示位置**：
- 技能树节点右侧：小圆点
- 预览面板顶部：状态标签
- 全局统计：Header区域数字

### 5.7 文件预览切换

**Markdown文件**：
- 使用 `react-markdown` 渲染
- 支持代码块高亮（`rehype-highlight`）
- 支持表格渲染
- 支持链接跳转（内部文件）

**代码文件**：
- 使用 `prism-react-renderer` 高亮
- 支持语言：Python、JavaScript、TypeScript、Shell
- 显示行号

**二进制文件**：
- 显示"无法预览二进制文件"
- 提供下载按钮

### 5.8 确认对话框设计

**删除确认**：
```
┌─────────────────────────────────────────┐
│  确认删除                                │
│                                          │
│  将删除以下技能：                          │
│  • resume-ats-optimizer                  │
│  • interview-prep-generator              │
│                                          │
│  同时删除:                                │
│  [x] input-zip中的zip文件                 │
│  [x] INDEX.md中的记录                     │
│                                          │
│  此操作不可撤销。                          │
│                                          │
│  [取消]              [确认删除]            │
└─────────────────────────────────────────┘
```

**移动/重命名确认**：
```
┌─────────────────────────────────────────┐
│  移动技能                                 │
│                                          │
│  resume-ats-optimizer                    │
│  → 目标分类: [Job Search ▼]               │
│                                          │
│  [x] 同步更新zip文件                      │
│  [x] 更新INDEX.md                        │
│                                          │
│  [取消]              [确认移动]            │
└─────────────────────────────────────────┘
```

### 5.9 主题切换

**支持三种主题**：
- `light`：浅色模式
- `dark`：深色模式
- `system`：跟随系统

**使用 Tailwind CSS 的 `dark:` 变体**：
```css
/* 示例 */
.bg-white dark:bg-gray-900
.text-gray-900 dark:text-gray-100
.border-gray-200 dark:border-gray-700
```

### 5.10 响应式适配

**最小宽度**：1024px（不支持移动端）

**断点**：
- `< 1024px`：显示提示"请在更大屏幕上使用"
- `1024px - 1280px`：左侧树宽度 240px
- `> 1280px`：左侧树宽度 280px（默认）

### 5.11 组件清单

| 组件 | 路径 | 功能 |
|------|------|------|
| App | `App.tsx` | 主布局、路由 |
| Header | `components/Header/` | 搜索、筛选、主题、全局操作 |
| SearchBar | `components/Header/SearchBar.tsx` | 搜索输入 |
| CategoryFilter | `components/Header/CategoryFilter.tsx` | 分类下拉 |
| StatusFilter | `components/Header/StatusFilter.tsx` | 状态下拉 |
| ThemeToggle | `components/Header/ThemeToggle.tsx` | 主题切换 |
| SkillTree | `components/SkillTree/` | 左侧技能树 |
| TreeNode | `components/SkillTree/TreeNode.tsx` | 树节点（分类/技能） |
| TreeCategory | `components/SkillTree/TreeCategory.tsx` | 分类节点 |
| TreeSkill | `components/SkillTree/TreeSkill.tsx` | 技能节点 |
| SkillPreview | `components/SkillPreview/` | 右侧预览面板 |
| PreviewHeader | `components/SkillPreview/PreviewHeader.tsx` | 技能信息头部 |
| FileList | `components/SkillPreview/FileList.tsx` | 文件列表 |
| ContentPreview | `components/SkillPreview/ContentPreview.tsx` | 内容渲染 |
| MarkdownPreview | `components/SkillPreview/MarkdownPreview.tsx` | Markdown渲染 |
| CodePreview | `components/SkillPreview/CodePreview.tsx` | 代码高亮 |
| ActionBar | `components/ActionBar/` | 底部操作栏 |
| SelectionInfo | `components/ActionBar/SelectionInfo.tsx` | 选中信息 |
| BatchActions | `components/ActionBar/BatchActions.tsx` | 批量操作按钮 |
| Dialogs | `components/Dialogs/` | 对话框 |
| DeleteDialog | `components/Dialogs/DeleteDialog.tsx` | 删除确认 |
| MoveDialog | `components/Dialogs/MoveDialog.tsx` | 移动确认 |
| RenameDialog | `components/Dialogs/RenameDialog.tsx` | 重命名确认 |
| SyncProgressDialog | `components/Dialogs/SyncProgressDialog.tsx` | 同步进度 |
| StatusBadge | `components/ui/StatusBadge.tsx` | 同步状态徽章 |
| LoadingSpinner | `components/ui/LoadingSpinner.tsx` | 加载动画 |
| EmptyState | `components/ui/EmptyState.tsx` | 空状态提示 |

---

## 6. 核心功能实现

### 6.1 预览模块实现逻辑

**流程**：
```
用户点击技能 → API调用 → 目录扫描 → 文件读取 → 返回数据 → 前端渲染
```

**后端实现**：
```typescript
async function getSkillDetail(skillPath: string): Promise<SkillDetail> {
  const fullPath = path.join(config.skillMainPath, skillPath)
  
  // 1. 验证路径存在
  if (!fs.existsSync(fullPath)) {
    throw new Error('SKILL_NOT_FOUND')
  }
  
  // 2. 扫描目录
  const files = await scanDirectory(fullPath)
  
  // 3. 读取SKILL.md
  const skillMdPath = path.join(fullPath, 'SKILL.md')
  const skillMdContent = await fs.readFile(skillMdPath, 'utf-8')
  const skillMdMeta = parseFrontmatter(skillMdContent)
  
  // 4. 检查zip状态
  const zipPath = path.join(config.inputZipPath, skillPath + '.zip')
  const hasZip = fs.existsSync(zipPath)
  
  return {
    name: skillMdMeta.name,
    path: skillPath,
    fullPath,
    category: extractCategory(skillPath),
    description: skillMdMeta.description,
    hasZip,
    zipPath: hasZip ? zipPath : null,
    skillMdContent,
    skillMdMeta,
    files,
    directories: files.filter(f => f.type === 'directory').map(f => f.path),
    totalSize: files.reduce((sum, f) => sum + f.size, 0),
    lastModified: getLatestModifiedTime(files)
  }
}
```

**前端渲染**：
- Markdown文件：使用 `react-markdown` + `rehype-highlight`
- 代码文件：使用 `prism-react-renderer` + 行号
- 二进制文件：显示提示 + 下载链接

### 6.2 同步模块实现逻辑

**流程**：
```
检查状态 → 对比时间戳 → 生成zip → 更新状态 → 返回结果
```

**状态对比逻辑**：
```typescript
async function checkSyncStatus(skillPath: string): Promise<SyncState> {
  const skillFullPath = path.join(config.skillMainPath, skillPath)
  const zipPath = path.join(config.inputZipPath, skillPath + '.zip')
  
  const skillStat = await fs.stat(skillFullPath)
  const skillModifiedTime = skillStat.mtime
  
  const zipExists = fs.existsSync(zipPath)
  
  if (!zipExists) {
    return {
      skillPath,
      status: 'missing',
      zipExists: false,
      zipModifiedTime: null,
      skillModifiedTime,
      lastSyncTime: null
    }
  }
  
  const zipStat = await fs.stat(zipPath)
  const zipModifiedTime = zipStat.mtime
  
  // zip比skill旧 → pending
  if (zipModifiedTime < skillModifiedTime) {
    return {
      skillPath,
      status: 'pending',
      zipExists: true,
      zipModifiedTime,
      skillModifiedTime,
      lastSyncTime: zipModifiedTime
    }
  }
  
  // zip比skill新或相等 → synced
  return {
    skillPath,
    status: 'synced',
    zipExists: true,
    zipModifiedTime,
    skillModifiedTime,
    lastSyncTime: zipModifiedTime
  }
}
```

**zip生成逻辑**：
```typescript
async function syncSkill(skillPath: string, force: boolean = false): Promise<SyncResponse> {
  const startTime = Date.now()
  
  const skillFullPath = path.join(config.skillMainPath, skillPath)
  const zipDir = path.join(config.inputZipPath, path.dirname(skillPath))
  const zipPath = path.join(zipDir, path.basename(skillPath) + '.zip')
  
  // 1. 确保目标目录存在
  await fs.ensureDir(zipDir)
  
  // 2. 如果已存在且不强制，检查是否需要更新
  if (!force && fs.existsSync(zipPath)) {
    const status = await checkSyncStatus(skillPath)
    if (status.status === 'synced') {
      return {
        success: true,
        zipPath,
        size: await getFileSize(zipPath),
        duration: Date.now() - startTime,
        error: null
      }
    }
  }
  
  // 3. 删除旧zip（如果存在）
  if (fs.existsSync(zipPath)) {
    await fs.remove(zipPath)
  }
  
  // 4. 生成新zip
  await createZip(skillFullPath, zipPath)
  
  return {
    success: true,
    zipPath,
    size: await getFileSize(zipPath),
    duration: Date.now() - startTime,
    error: null
  }
}
```

### 6.3 INDEX更新模块实现逻辑

**流程**：
```
读取INDEX.md → 解析表格 → 定位目标 → 修改内容 → 写入文件
```

**解析INDEX.md**：
```typescript
async function parseIndexMd(): Promise<IndexCategory[]> {
  const content = await fs.readFile(config.indexPath, 'utf-8')
  const lines = content.split('\n')
  
  const categories: IndexCategory[] = []
  let currentCategory: IndexCategory | null = null
  let inTable = false
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    
    // 检测分类标题（## xxx）
    if (line.startsWith('## ') && !line.startsWith('## Search')) {
      const categoryName = line.replace('## ', '').trim()
      currentCategory = {
        name: categoryName,
        slug: slugify(categoryName),
        description: '',
        skills: []
      }
      categories.push(currentCategory)
      inTable = false
    }
    
    // 检测表格开始（| Skill | Description |）
    if (line.startsWith('| Skill |') || line.startsWith('| Skill|')) {
      inTable = true
      continue
    }
    
    // 检测表格分隔行（|---|---|）
    if (inTable && line.match(/^\|[-:]+\|[-:]+\|/)) {
      continue
    }
    
    // 解析表格行
    if (inTable && line.startsWith('|') && currentCategory) {
      const match = line.match(/\|\s*\[([^\]]+)\]\(([^)]+)\)\s*\|\s*([^|]+)\s*\|/)
      if (match) {
        currentCategory.skills.push({
          name: match[1],
          link: match[2],
          description: match[3].trim(),
          category: currentCategory.name,
          lineNumber: i
        })
      }
    }
  }
  
  return categories
}
```

**添加技能到INDEX**：
```typescript
async function addSkillToIndex(skill: IndexEntry, category: string): Promise<void> {
  // 1. 备份原文件
  const backupPath = config.indexPath + '.backup'
  await fs.copy(config.indexPath, backupPath)
  
  // 2. 读取并解析
  const content = await fs.readFile(config.indexPath, 'utf-8')
  const lines = content.split('\n')
  
  // 3. 找到目标分类的表格末尾
  let targetLine = -1
  let foundCategory = false
  
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes(`## ${category}`)) {
      foundCategory = true
    }
    if (foundCategory && lines[i].startsWith('|') && !lines[i].includes('Skill') && !lines[i].match(/^\|[-:]+/)) {
      // 找到表格最后一行
      targetLine = i
    }
    if (foundCategory && !lines[i].startsWith('|') && targetLine > 0) {
      // 表格结束
      break
    }
  }
  
  // 4. 插入新行
  const newLine = `| [${skill.name}](${skill.link}) | ${skill.description} |`
  lines.splice(targetLine + 1, 0, newLine)
  
  // 5. 写入文件
  await fs.writeFile(config.indexPath, lines.join('\n'))
}
```

### 6.4 搜索模块实现逻辑

**流程**：
```
接收关键词 → 确定范围 → 扫描匹配 → 返回结果
```

**实现**：
```typescript
async function searchSkills(query: SearchQuery): Promise<SearchResponse> {
  const results: SearchResponse['results'] = []
  
  // 1. 获取所有技能
  const allSkills = await getAllSkills()
  
  // 2. 筛选分类（如果指定）
  let targetSkills = query.category 
    ? allSkills.filter(s => s.category === query.category)
    : allSkills
  
  // 3. 搜索匹配
  for (const skill of targetSkills) {
    const matches: SearchResponse['results'][0]['matches'] = []
    
    // 名称匹配
    if (query.scope === 'name' || query.scope === 'all') {
      if (skill.name.toLowerCase().includes(query.q.toLowerCase())) {
        matches.push({
          field: 'name',
          snippet: skill.name
        })
      }
    }
    
    // 描述匹配
    if (query.scope === 'description' || query.scope === 'all') {
      if (skill.description.toLowerCase().includes(query.q.toLowerCase())) {
        matches.push({
          field: 'description',
          snippet: extractSnippet(skill.description, query.q)
        })
      }
    }
    
    // 内容匹配（需要读取SKILL.md）
    if (query.scope === 'content' || query.scope === 'all') {
      const skillMdPath = path.join(config.skillMainPath, skill.path, 'SKILL.md')
      const content = await fs.readFile(skillMdPath, 'utf-8')
      const contentMatches = findMatchesInContent(content, query.q)
      contentMatches.forEach(m => {
        matches.push({
          field: 'content',
          snippet: m.snippet,
          lineNumber: m.lineNumber
        })
      })
    }
    
    if (matches.length > 0) {
      results.push({ skill, matches })
    }
  }
  
  return {
    query: query.q,
    total: results.length,
    results
  }
}
```

### 6.5 删除模块实现逻辑

**流程**：
```
确认删除 → 删除skill-main目录 → 删除input-zip文件 → 更新INDEX.md → 返回结果
```

**实现**：
```typescript
async function deleteSkill(
  skillPath: string, 
  options: { deleteZip: boolean, updateIndex: boolean }
): Promise<DeleteSkillResponse> {
  const deletedFiles: string[] = []
  
  // 1. 删除skill-main目录
  const skillFullPath = path.join(config.skillMainPath, skillPath)
  if (fs.existsSync(skillFullPath)) {
    const files = await fs.readdir(skillFullPath)
    deletedFiles.push(...files.map(f => path.join(skillPath, f)))
    await fs.remove(skillFullPath)
  }
  
  // 2. 删除zip（如果指定）
  let deletedZip = false
  if (options.deleteZip) {
    const zipPath = path.join(config.inputZipPath, skillPath + '.zip')
    if (fs.existsSync(zipPath)) {
      await fs.remove(zipPath)
      deletedZip = true
    }
  }
  
  // 3. 更新INDEX.md（如果指定）
  let indexUpdated = false
  if (options.updateIndex) {
    await removeSkillFromIndex(skillPath)
    indexUpdated = true
  }
  
  return {
    success: true,
    deletedFiles,
    deletedZip,
    indexUpdated
  }
}
```

### 6.6 移动/重命名模块实现逻辑

**移动流程**：
```
验证目标 → 复制/移动目录 → 更新zip → 更新INDEX.md → 删除原目录
```

**重命名流程**：
```
验证新名称 → 重命名目录 → 重命名zip → 更新INDEX.md → 返回结果
```

**实现**：
```typescript
async function moveSkill(
  oldPath: string,
  newPath: string,
  options: { updateZip: boolean, updateIndex: boolean }
): Promise<PatchSkillResponse> {
  const oldFullPath = path.join(config.skillMainPath, oldPath)
  const newFullPath = path.join(config.skillMainPath, newPath)
  
  // 1. 验证目标路径不存在
  if (fs.existsSync(newFullPath)) {
    throw new Error('目标路径已存在')
  }
  
  // 2. 确保目标目录存在
  await fs.ensureDir(path.dirname(newFullPath))
  
  // 3. 移动目录
  await fs.move(oldFullPath, newFullPath)
  
  // 4. 更新zip
  let zipUpdated = false
  if (options.updateZip) {
    const oldZipPath = path.join(config.inputZipPath, oldPath + '.zip')
    const newZipPath = path.join(config.inputZipPath, newPath + '.zip')
    
    if (fs.existsSync(oldZipPath)) {
      await fs.ensureDir(path.dirname(newZipPath))
      await fs.move(oldZipPath, newZipPath)
      zipUpdated = true
    }
  }
  
  // 5. 更新INDEX.md
  let indexUpdated = false
  if (options.updateIndex) {
    await updateSkillPathInIndex(oldPath, newPath)
    indexUpdated = true
  }
  
  return {
    success: true,
    oldPath,
    newPath,
    zipUpdated,
    indexUpdated
  }
}
```

### 6.7 错误处理与恢复机制

**错误类型**：
```typescript
enum ErrorCode {
  SKILL_NOT_FOUND = '技能不存在',
  FILE_NOT_FOUND = '文件不存在',
  SYNC_FAILED = '同步失败',
  DELETE_FAILED = '删除失败',
  MOVE_FAILED = '移动失败',
  INDEX_PARSE_ERROR = 'INDEX解析失败',
  PERMISSION_DENIED = '权限不足',
  PATH_INVALID = '路径无效',
  TARGET_EXISTS = '目标已存在'
}
```

**恢复机制**：
1. **INDEX备份**：每次修改INDEX.md前自动创建 `.backup` 文件
2. **事务性操作**：移动/删除操作失败时，尝试恢复原状态
3. **错误日志**：记录所有失败操作到日志文件

**实现示例**：
```typescript
async function safeUpdateIndex(operation: () => Promise<void>): Promise<void> {
  const backupPath = config.indexPath + '.backup'
  
  // 1. 创建备份
  await fs.copy(config.indexPath, backupPath)
  
  try {
    // 2. 执行操作
    await operation()
    
    // 3. 成功后删除备份（可选保留）
    // await fs.remove(backupPath)
  } catch (error) {
    // 4. 失败后恢复
    await fs.copy(backupPath, config.indexPath)
    throw error
  }
}
