// 分类枚举
export const CATEGORIES = [
  'office-files',
  'design',
  'audio-video',
  'search',
  'writing',
  'dev-test',
  'skill-dev',
  'collaboration',
  'ai-engineering',
  'marketing',
  'pm',
  'job-search'
] as const

export type Category = typeof CATEGORIES[number]

export const CATEGORY_LABELS: Record<Category, string> = {
  'office-files': 'Office Files 文档处理',
  'design': 'Design 视觉设计',
  'audio-video': 'Audio/Video 音视频',
  'search': 'Search 信息搜索',
  'writing': 'Writing 写作研究',
  'dev-test': 'Dev & Testing 开发测试',
  'skill-dev': 'Skill Development 技能开发',
  'collaboration': 'Collaboration 协作平台',
  'ai-engineering': 'AI Engineering AI工程',
  'marketing': 'Marketing 市场营销',
  'pm': 'Product Manager 产品经理',
  'job-search': 'Job Search 求职技能'
}

// Skill 基础数据结构
export interface Skill {
  name: string           // 技能名称
  path: string           // 相对路径
  fullPath: string       // 绝对路径
  category: string       // 所属分类
  description: string    // 从INDEX.md提取的描述
  hasZip: boolean        // 是否已生成zip
  zipPath: string | null // zip文件路径
}

// Skill 完整数据结构（预览时使用）
export interface SkillDetail extends Skill {
  skillMdContent: string       // SKILL.md完整内容
  skillMdMeta: SkillMdMeta     // YAML frontmatter解析结果
  files: SkillFile[]           // 目录下所有文件
  directories: string[]        // 子目录列表
  totalSize: number            // 总大小（字节）
  lastModified: Date           // 最后修改时间
}

export interface SkillMdMeta {
  name: string
  description: string
}

// 目录树节点结构
export interface TreeNode {
  id: string                    // 唯一标识
  name: string                  // 显示名称
  type: 'category' | 'skill'    // 节点类型
  path: string                  // 相对路径
  children: TreeNode[]          // 子节点
  skill?: Skill                 // 技能数据
  expanded?: boolean            // 是否展开
}

// 同步状态枚举
export type SyncStatus = 
  | 'synced'    // skill-main和input-zip都有，且zip是最新的
  | 'pending'   // skill-main有，input-zip缺失或过期
  | 'missing'   // skill-main有，input-zip完全没有
  | 'error'     // 同步失败

export interface SyncState {
  skillPath: string
  status: SyncStatus
  zipExists: boolean
  zipModifiedTime: Date | null
  skillModifiedTime: Date
  lastSyncTime: Date | null
}

// INDEX.md 表格行结构
export interface IndexEntry {
  name: string              // 技能名称（链接文本）
  link: string              // Markdown链接路径
  description: string       // 描述文本
  category: string          // 所属分类
  lineNumber: number        // 在INDEX.md中的行号
}

export interface IndexCategory {
  name: string              // 分类名称
  slug: string              // URL slug
  description: string       // 分类说明
  skills: IndexEntry[]      // 该分类下的技能
}

// 预览内容结构
export interface PreviewContent {
  skill: SkillDetail
  activeFile: string        // 当前查看的文件路径
  activeContent: string     // 当前文件内容
  contentType: 'markdown' | 'code' | 'text' | 'binary'
  language?: string         // 代码语言
}

// 文件元数据结构
export interface SkillFile {
  name: string              // 文件名
  path: string              // 相对路径
  fullPath: string          // 绝对路径
  type: FileType            // 文件类型
  size: number              // 大小（字节）
  modifiedTime: Date        // 修改时间
  isBinary: boolean         // 是否二进制文件
}

export type FileType = 
  | 'skill-md'              // SKILL.md
  | 'markdown'              // 其他.md文件
  | 'script'                // .py/.js/.mjs等脚本
  | 'reference'             // references目录下的文档
  | 'config'                // 配置文件
  | 'binary'                // 图片、字体等二进制
  | 'other'                 // 其他

// 操作日志结构
export interface OperationLog {
  id: string
  type: 'sync' | 'delete' | 'move' | 'rename' | 'index-update'
  skillPath: string
  timestamp: Date
  status: 'success' | 'failed' | 'pending'
  details: string
  error?: string
}

// API 请求/响应类型
export interface GetSkillsQuery {
  category?: Category
  search?: string
  syncStatus?: SyncStatus
  hasZip?: boolean
}

export interface GetSkillsResponse {
  total: number
  skills: Skill[]
  categories: {
    name: Category
    label: string
    count: number
  }[]
}

export interface GetSkillDetailResponse {
  skill: SkillDetail
  syncStatus: SyncState
}

export interface GetFilesResponse {
  files: SkillFile[]
  directories: string[]
  totalSize: number
}

export interface GetFileContentResponse {
  content: string
  contentType: 'markdown' | 'code' | 'text' | 'binary'
  language?: string
  size: number
}

export interface SyncRequest {
  path: string
  force?: boolean
}

export interface SyncResponse {
  success: boolean
  zipPath: string
  size: number
  duration: number
  error?: string
}

export interface BatchSyncRequest {
  paths?: string[]
  status?: SyncStatus
}

export interface BatchSyncResponse {
  total: number
  success: number
  failed: number
  results: {
    path: string
    success: boolean
    error?: string
  }[]
}

export interface SyncStatusResponse {
  totalSkills: number
  synced: number
  pending: number
  missing: number
  error: number
  details: SyncState[]
}

export interface UpdateIndexRequest {
  action: 'add' | 'remove' | 'update'
  skill?: IndexEntry
  removePath?: string
  category?: string
}

export interface UpdateIndexResponse {
  success: boolean
  indexPath: string
  backupPath: string
  error?: string
}

export interface DeleteSkillQuery {
  deleteZip?: boolean
  updateIndex?: boolean
}

export interface DeleteSkillResponse {
  success: boolean
  deletedFiles: string[]
  deletedZip: boolean
  indexUpdated: boolean
  error?: string
}

export interface PatchSkillRequest {
  action: 'move' | 'rename'
  newPath?: string
  newName?: string
  updateZip?: boolean
  updateIndex?: boolean
}

export interface PatchSkillResponse {
  success: boolean
  oldPath: string
  newPath: string
  zipUpdated: boolean
  indexUpdated: boolean
  error?: string
}

export interface GetCategoriesResponse {
  categories: {
    id: Category
    label: string
    path: string
    count: number
  }[]
  total: number
}

export interface SearchQuery {
  q: string
  scope?: 'name' | 'description' | 'content' | 'all'
  category?: Category
}

export interface SearchResponse {
  query: string
  total: number
  results: {
    skill: Skill
    matches: {
      field: string
      snippet: string
      lineNumber?: number
    }[]
  }[]
}

export interface ErrorResponse {
  error: {
    code: string
    message: string
    details?: string
  }
  statusCode: number
}
