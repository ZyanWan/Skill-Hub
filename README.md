<div align="center">

**Languages**: [简体中文](./README.md) · [English](./README.en.md)

<img src="./assets/logo.png" alt="Skill-Hub Logo" width="140" />

# Skill-Hub

**可导入、可扩展的 Agent Skills 技能库**

收录 **367 个**开箱即用的技能包，覆盖 **12 个**领域，为 Claude Code、Cursor、Codex、OpenCode、Gemini CLI 等 AI 编码代理提供领域专业知识。

![skills](https://img.shields.io/badge/Skills-367-4E9EFF) ![categories](https://img.shields.io/badge/Categories-12-32C48D) ![platform](https://img.shields.io/badge/Platforms-Claude%20Code%20%C2%B7%20Cursor%20%C2%B7%20Codex-7C6CF0) ![tool](https://img.shields.io/badge/skill--tool.py-StdLib%20Only-F59E0B)

</div>

> Skill-Hub 是一个技能即文件（skills-as-files）的仓库：每个技能是包含 `SKILL.md`（YAML frontmatter + 指令正文）的独立目录，可附带脚本、参考文档与模板资源。技能源码位于 `skill-main/`，同时提供 `input-zip/` 压缩包版本，直接上传即可完成平台导入。

## 目录

- [核心概念](#核心概念)
- [目录结构](#目录结构)
- [技能库总览](#技能库总览)
- [快速开始](#快速开始)
- [管理工具：skill-tool.py](#管理工具skill-toolpy)
- [新增技能的流程](#新增技能的流程)
- [开发约定](#开发约定)
- [依赖要求](#依赖要求)

---

## 核心概念

Agent Skill 是扩展 Agent 能力的模块化指令包：一个目录 + 一个 `SKILL.md` 入口文件 + 可选的脚本、参考文档与模板资源。Agent 在相关任务被触发时按需加载，其特性包括：

- **按需加载**：技能仅在相关时被读取，不消耗常驻上下文
- **渐进式披露**：`SKILL.md` 只写概要，详细内容放在 `references/`、`scripts/`、`routes/` 等子目录按需读取
- **可组合**：多个技能可叠加组合成复杂工作流

每个技能都必须有一个符合以下规范的 `SKILL.md`：

```markdown
---
name: lowercase-hyphenated-name   # 小写字母/数字/连字符，不含保留词
description: 第三方口吻描述该技能的功能与触发时机  # ≤1024 字符
---

# 指令正文（建议 <500 行，超长内容拆分为引用文件）
```

规范细节见 [athropic_official_docs/skills_overview.md](./athropic_official_docs/skills_overview.md) 与 [athropic_official_docs/best_practices.md](./athropic_official_docs/best_practices.md)。

## 目录结构

```
Skill-Hub/
├── skill-main/               # 技能源码目录（开发与编辑的主工作区）
│   ├── INDEX.md              # 技能主目录：全量技能清单与分类统计
│   ├── general/              # 通用技能
│   │   ├── office-files/     #   docx / pdf / pptx / xlsx
│   │   ├── design/           #   UI/UX、艺术设计、GSAP 动画
│   │   ├── search/           #   网页搜索、爬取、深度调研
│   │   ├── writing/          #   文档协作、论文写作、SOP 生成
│   │   ├── audio-video/      #   TTS、视频生成、GIF 创作
│   │   ├── dev-test/         #   调试、测试、规范驱动开发
│   │   ├── collaboration/    #   飞书/Lark CLI 工具集
│   │   └── skill-dev/        #   技能创建与管理
│   └── career/               # 职业领域技能
│       ├── ai-engineering/   #   训练 / 推理 / 量化 / Agent 框架
│       ├── marketing/        #   增长 / SEO / 广告 / CRO
│       ├── pm/               #   PRD / JTBD / 路线图 / 定价
│       └── job-search/       #   简历 / 面试 / 谈薪
├── input-zip/                # 技能导入包（zip 版，供平台直接上传导入）
│   └── INDEX.md              # 导入包版目录（链接指向 .zip）
├── scripts/
│   └── skill-tool.py         # 目录 / 打包 / 校验统一 CLI 工具（仅标准库）
├── skill-manager/            # 本地可视化管理平台（React + Fastify）
├── template/
│   └── SKILL.md              # 新建技能的最小模板
└── athropic_official_docs/   # Anthropic 官方技能编写文档（中文）
```

## 技能库总览

### 技能来源

技能包由两类来源构成，以 `skill-main/` 目录为准：

1. **自创技能**：本项目自行编写，覆盖办公文档、视觉设计、开发测试、产品管理等通用与职业领域。
2. **GitHub 优质仓库**：从社区与官方仓库收录并纳入本库统一管理，例如：
   - [reverse-skill](https://github.com/zhaoxuya520/reverse-skill)（安全任务技能路由包）
   - Firecrawl 官方技能集（`firecrawl-skills-main/`）
   - Tavily 官方技能集（`tavilyskill-main/`）
   - DaVinci AutoEdit Agent 视频剪辑技能集
   - GSAP 官方动画技能集（`gsap/`）

所有技能统一遵循本项目 SKILL.md 规范，来源不影响使用方式——从 [skill-main/INDEX.md](./skill-main/INDEX.md) 浏览，或从 `input-zip/` 直接导入即可。

### 技能统计

[skill-main/INDEX.md](./skill-main/INDEX.md) 是权威技能清单，当前共 **367 个技能、12 个分类**：

| 分类 | 说明 | 数量 |
|------|------|------|
| Office Files 文档处理 | Word / PDF / PPT / Excel | 4 |
| Design 视觉设计 | UI/UX、艺术设计、GSAP 动画 | 22 |
| Audio/Video 音视频 | 视频 / 语音合成 | 6 |
| Search 信息搜索 | 网页搜索 / 爬取 / 多平台调研 | 22 |
| Writing 写作研究 | 文档 / 论文 / 写作 | 7 |
| Dev & Testing 开发测试 | 前端 / 调试 / 测试 | 93 |
| Skill Development 技能开发 | Skill 创建 / 管理 | 2 |
| AI Engineering AI工程 | 训练 / 推理 / 量化 / Agent | 82 |
| Marketing 市场营销 | 增长 / SEO / 广告 | 38 |
| Product Manager 产品经理 | PRD / JTBD / 路线图 | 45 |
| Collaboration 协作平台 | 飞书 / Lark CLI 工具集 | 26 |
| Job Search 求职技能 | 简历 / 面试 / 谈薪 / Offer | 20 |

## 快速开始

### 1. 使用技能

技能以两种形式提供，任选其一：

1. **源码形式**（`skill-main/`）：把技能目录放入你的 Agent 技能目录（如 Claude Code 的 `~/.claude/skills/`），Agent 即可自动发现并使用。
2. **导入包形式**（`input-zip/`）：将对应的 `.zip` 压缩包直接上传到支持技能导入的平台（Claude Code、Cursor、Codex、Gemini CLI 等）。

不确定哪个技能适合你的任务时，可先在 [skill-main/INDEX.md](./skill-main/INDEX.md) 中按分类浏览，或使用 Skill Manager 的 AI 问答功能。

### 2. 本地可视化管理（Skill Manager）

`skill-manager/` 是一个本地 Web 平台，提供技能树浏览、内容预览、zip 同步、INDEX.md 管理、搜索筛选，以及基于 Deepseek API 的 AI 技能推荐问答。

```bash
cd skill-manager
Copy-Item .env.example .env   # 填写 DEEPSEEK_API_KEY
npm run install:all
npm run dev
```

启动后前端运行于 http://localhost:5173，后端 API 运行于 http://localhost:3000。详细说明见 [skill-manager/README.md](./skill-manager/README.md)。

### 3. 命令行维护（skill-tool.py）

```bash
python scripts/skill-tool.py -h        # 查看全部用法
python scripts/skill-tool.py missing   # 找出未登记技能
python scripts/skill-tool.py verify    # 完整性校验
```

## 管理工具：skill-tool.py

[scripts/skill-tool.py](./scripts/skill-tool.py) 是零第三方依赖的 Python 统一 CLI，用于技能目录、导入包与 INDEX.md 的日常维护：

| 子命令 | 功能 |
|--------|------|
| `missing` | 找出 `skill-main` 中未登记到 INDEX.md 的技能 |
| `index-update` | 从 JSON 插入新技能条目并更新分类计数（支持 `--dry-run`） |
| `zip` | 按"包裹式"规范打包技能目录到 `input-zip` |
| `rewrap` | 把平铺式 zip（SKILL.md 在根）规范为包裹式 |
| `audit` | 复核 input-zip 打包结构（映射 / 结构 / 重复 / 多技能包） |
| `sync-index` | 将 `input-zip/INDEX.md` 从 `skill-main/INDEX.md` 同步（链接带 `.zip`） |
| `verify` | 最终完整性校验（目录、zip、INDEX.md 三方对齐） |

## 新增技能的流程

向 `skill-main` 添加一个新技能时，按以下标准流程操作：

1. **创建技能**：在 `skill-main/<分类>/` 下新建目录，参照 [template/SKILL.md](./template/SKILL.md) 编写 `SKILL.md`（含合法的 name/description frontmatter）。
2. **登记 INDEX.md**：读取新技能的 frontmatter，按分类插入 [skill-main/INDEX.md](./skill-main/INDEX.md) 对应表格，并更新顶部分类计数表。可用 `python scripts/skill-tool.py index-update` 辅助。
3. **同步打包**：为技能生成 zip 到 `input-zip/`（路径 = `input-zip/<技能相对路径>.zip`，zip 根目录包含技能文件夹本身）。可用 `python scripts/skill-tool.py zip` 补包。
4. **同步导入包目录**：运行 `python scripts/skill-tool.py sync-index` 同步 `input-zip/INDEX.md`。
5. **验证**：运行 `python scripts/skill-tool.py verify`，确保 INDEX.md 条目数 == 目录中 SKILL.md 数、每个已登记技能都有对应 zip。

## 开发约定

- 路径统一使用正斜杠（`/`），即使是在 Windows 上。
- `INDEX.md` 与 `SKILL.md` 的描述为双语风格：中文面向使用者，英文用于代码与命令。
- `SKILL.md` 指令保持精简，正文建议 <500 行，详细内容拆分为 `references/`（API 参考、示例）、`scripts/`（可执行脚本）、`assets/`（静态资源）、`routes/`（工作流变体）子目录，并遵循渐进式披露。
- `reverse-skill` 为安全任务技能路由包：根目录无 SKILL.md，路由入口是 `skills/SKILL.md`，内部包含多个下游安全技能，其开发与使用规范见该目录下的 `README.md` 与 `AGENTS.md`。

## 依赖要求

- **Python 技能**：多数仅用标准库；部分需要 `pypdf`、`pdfplumber`、`openpyxl` 等第三方包（见各技能自身说明）。
- **Office 技能**（docx / pptx / xlsx）：通过 `scripts/office/soffice.py` 调用 LibreOffice，可能按需调用 Node 库（`docx`、`pptxgenjs`）。
- **Lark/Feishu CLI 技能**：需要安装并配置 `lark-cli`。
- **Skill Manager**：Node.js 18+，依赖见 `skill-manager/package.json`。
