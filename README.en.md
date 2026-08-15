<div align="center">

**Languages**: [简体中文](./README.md) · [English](./README.en.md)

<img src="./assets/logo.png" alt="Skill-Hub Logo" width="140" />

# Skill-Hub

**Importable, Extensible Agent Skills Library**

A collection of **367 ready-to-use skill packages** spanning **12 domains**, providing domain-specific expertise for AI coding agents such as Claude Code, Cursor, Codex, OpenCode, and Gemini CLI.

![skills](https://img.shields.io/badge/Skills-367-4E9EFF) ![categories](https://img.shields.io/badge/Categories-12-32C48D) ![platform](https://img.shields.io/badge/Platforms-Claude%20Code%20%C2%B7%20Cursor%20%C2%B7%20Codex-7C6CF0) ![tool](https://img.shields.io/badge/skill--tool.py-StdLib%20Only-F59E0B)

</div>

> Skill-Hub is a skills-as-files repository: each skill is an independent directory containing a `SKILL.md` entry (YAML frontmatter + instruction body), optionally bundled with scripts, reference docs, and template assets. Skill sources live in `skill-main/`, with a zipped import distribution under `input-zip/` that can be uploaded directly to supported platforms.

## Table of Contents

- [Core Concepts](#core-concepts)
- [Repository Structure](#repository-structure)
- [Skill Library Overview](#skill-library-overview)
- [Quick Start](#quick-start)
- [Management Tool: skill-tool.py](#management-tool-skill-toolpy)
- [Adding a New Skill](#adding-a-new-skill)
- [Development Conventions](#development-conventions)
- [Requirements](#requirements)

---

## Core Concepts

An Agent Skill is a modular instruction package that extends an agent's capabilities: one directory + one `SKILL.md` entry file + optional scripts, reference docs, and template assets. The agent loads it on demand when a related task is triggered:

- **On-demand loading**: skills are read only when relevant, consuming no persistent context
- **Progressive disclosure**: `SKILL.md` holds only the overview; details live in `references/`, `scripts/`, `routes/`, etc. and are loaded as needed
- **Composable**: multiple skills can be combined into complex workflows

Every skill must have a `SKILL.md` following this spec:

```markdown
---
name: lowercase-hyphenated-name   # lowercase letters/digits/hyphens, no reserved words
description: Third-person description of what the skill does and when to trigger it  # ≤1024 chars
---

# Instruction body (keep under 500 lines; split longer content into reference files)
```

See [athropic_official_docs/skills_overview.md](./athropic_official_docs/skills_overview.md) and [athropic_official_docs/best_practices.md](./athropic_official_docs/best_practices.md) for the detailed spec.

## Repository Structure

```
Skill-Hub/
├── skill-main/               # Skill sources (primary workspace for development and editing)
│   ├── INDEX.md              # Master catalog: full skill list with category stats
│   ├── general/              # General-purpose skills
│   │   ├── office-files/     #   docx / pdf / pptx / xlsx
│   │   ├── design/           #   UI/UX, art design, GSAP animations
│   │   ├── search/           #   Web search, crawling, deep research
│   │   ├── writing/          #   Doc collaboration, paper writing, SOP generation
│   │   ├── audio-video/      #   TTS, video generation, GIF creation
│   │   ├── dev-test/         #   Debugging, testing, spec-driven development
│   │   ├── collaboration/    #   Feishu/Lark CLI toolkit
│   │   └── skill-dev/        #   Skill authoring and management
│   └── career/               # Career-domain skills
│       ├── ai-engineering/   #   Training / inference / quantization / agent frameworks
│       ├── marketing/        #   Growth / SEO / ads / CRO
│       ├── pm/               #   PRD / JTBD / roadmap / pricing
│       └── job-search/       #   Resume / interview / negotiation
├── input-zip/                # Skill import packages (zipped, for direct platform import)
│   └── INDEX.md              # Import edition catalog (links point to .zip files)
├── scripts/
│   └── skill-tool.py         # Unified CLI for catalog / packaging / verification (stdlib only)
├── skill-manager/            # Local visual management platform (React + Fastify)
├── template/
│   └── SKILL.md              # Minimal template for new skills
└── athropic_official_docs/   # Anthropic official skill authoring docs (Chinese)
```

## Skill Library Overview

### Skill Sources

Skills come from two sources, with `skill-main/` as the source of truth:

1. **In-house skills**: authored by this project, covering office documents, visual design, development and testing, product management, and other general and career domains.
2. **Curated from high-quality GitHub repositories**: imported and managed uniformly in this library, for example:
   - [reverse-skill](https://github.com/zhaoxuya520/reverse-skill) (security-task skill router)
   - Firecrawl official skill set (`firecrawl-skills-main/`)
   - Tavily official skill set (`tavilyskill-main/`)
   - DaVinci AutoEdit Agent video-editing skill set
   - GSAP official animation skill set (`gsap/`)

All skills follow this project's SKILL.md spec; the source does not affect how they are used — browse [skill-main/INDEX.md](./skill-main/INDEX.md) or import directly from `input-zip/`.

### Skill Stats

[skill-main/INDEX.md](./skill-main/INDEX.md) is the authoritative catalog, currently listing **367 skills across 12 categories**:

| Category | Description | Count |
|----------|-------------|-------|
| Office Files | Word / PDF / PPT / Excel | 4 |
| Design | UI/UX, art design, GSAP animations | 22 |
| Audio/Video | Video / speech synthesis | 6 |
| Search | Web search / crawling / multi-platform research | 22 |
| Writing | Docs / papers / writing | 7 |
| Dev & Testing | Frontend / debugging / testing | 93 |
| Skill Development | Skill authoring / management | 2 |
| AI Engineering | Training / inference / quantization / agents | 82 |
| Marketing | Growth / SEO / ads | 38 |
| Product Manager | PRD / JTBD / roadmap | 45 |
| Collaboration | Feishu / Lark CLI toolkit | 26 |
| Job Search | Resume / interview / negotiation / offers | 20 |

## Quick Start

### 1. Using Skills

Skills are available in two forms — pick either:

1. **Source form** (`skill-main/`): copy a skill directory into your agent's skills directory (e.g. `~/.claude/skills/` for Claude Code), and the agent will discover and use it automatically.
2. **Import-package form** (`input-zip/`): upload the matching `.zip` directly to a platform that supports skill import (Claude Code, Cursor, Codex, Gemini CLI, etc.).

Not sure which skill fits your task? Browse by category in [skill-main/INDEX.md](./skill-main/INDEX.md), or use Skill Manager's AI Q&A.

### 2. Local Visual Management (Skill Manager)

`skill-manager/` is a local web platform offering a skill tree, content preview, zip sync, INDEX.md management, search/filter, and AI skill recommendation backed by the Deepseek API.

```bash
cd skill-manager
Copy-Item .env.example .env   # fill in DEEPSEEK_API_KEY
npm run install:all
npm run dev
```

After startup the frontend runs at http://localhost:5173 and the backend API at http://localhost:3000. See [skill-manager/README.md](./skill-manager/README.md) for details.

### 3. CLI Maintenance (skill-tool.py)

```bash
python scripts/skill-tool.py -h        # show all commands
python scripts/skill-tool.py missing   # find unregistered skills
python scripts/skill-tool.py verify    # integrity check
```

## Management Tool: skill-tool.py

[scripts/skill-tool.py](./scripts/skill-tool.py) is a unified CLI with zero third-party dependencies, for day-to-day maintenance of the skill catalog, import packages, and INDEX.md:

| Subcommand | Purpose |
|------------|---------|
| `missing` | Find skills under `skill-main` not registered in INDEX.md |
| `index-update` | Insert new skill entries from JSON and update category counts (supports `--dry-run`) |
| `zip` | Package skill directories into `input-zip` following the "wrapped" convention |
| `rewrap` | Normalize flat zips (SKILL.md at root) into the wrapped form |
| `audit` | Audit input-zip packaging structure (mapping / structure / duplicates / multi-skill packages) |
| `sync-index` | Sync `input-zip/INDEX.md` from `skill-main/INDEX.md` (links with `.zip` suffix) |
| `verify` | Final integrity check (alignment of directories, zips, and INDEX.md) |

## Adding a New Skill

To add a skill under `skill-main`, follow the standard workflow:

1. **Create the skill**: create a directory under `skill-main/<category>/` and write a `SKILL.md` (with valid name/description frontmatter) based on [template/SKILL.md](./template/SKILL.md).
2. **Register in INDEX.md**: read the new skill's frontmatter, insert it into the matching table in [skill-main/INDEX.md](./skill-main/INDEX.md), and update the category count table on top. You can use `python scripts/skill-tool.py index-update` as a helper.
3. **Package the zip**: generate a zip into `input-zip/` (path = `input-zip/<relative skill path>.zip`, with the skill folder itself at the zip root). Use `python scripts/skill-tool.py zip` to backfill.
4. **Sync the import catalog**: run `python scripts/skill-tool.py sync-index` to sync `input-zip/INDEX.md`.
5. **Verify**: run `python scripts/skill-tool.py verify` to ensure INDEX.md entry count equals the number of SKILL.md directories and every registered skill has a corresponding zip.

## Development Conventions

- Use forward slashes (`/`) in all paths, even on Windows.
- Descriptions in `INDEX.md` and `SKILL.md` are bilingual: Chinese for end users, English for code and commands.
- Keep `SKILL.md` instructions concise — body under 500 lines. Split details into `references/` (API references, examples), `scripts/` (executable scripts), `assets/` (static resources), and `routes/` (workflow variants), following progressive disclosure.
- `reverse-skill` is a security-task skill router: no SKILL.md at its root; the routing entry is `skills/SKILL.md`, containing multiple downstream security skills. See its `README.md` and `AGENTS.md` for development and usage conventions.

## Requirements

- **Python skills**: most use only the standard library; some need third-party packages such as `pypdf`, `pdfplumber`, `openpyxl` (see each skill's own docs).
- **Office skills** (docx / pptx / xlsx): invoke LibreOffice via `scripts/office/soffice.py` and may call Node libraries (`docx`, `pptxgenjs`) on demand.
- **Lark/Feishu CLI skills**: require `lark-cli` installed and configured.
- **Skill Manager**: Node.js 18+, dependencies listed in `skill-manager/package.json`.
