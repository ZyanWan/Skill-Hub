# AGENTS.md

## What this repo is

A collection of **OpenCode / Claude Agent Skills** — modular instruction files that extend agent capabilities for domain-specific tasks. Each skill is a directory with a `SKILL.md` (YAML frontmatter + Markdown instructions) and optional bundled scripts/resources.

## Directory structure

```
skill-main/            # skill source code (one directory per skill, each with SKILL.md)
  INDEX.md             # master catalog of all skills
  general/             # domain-agnostic skills
    office-files/      # docx, pdf, pptx, xlsx
    design/            # visual design (frontend-design, gsap, pencil-design, ...)
    search/            # search & research (tavily, firecrawl, last30days)
    dev-test/          # debugging, testing, spec-driven dev
    writing/           # writing & research
    audio-video/       # audio/video (TTS, Remotion, GIF)
    collaboration/     # Lark/Feishu CLI tools
    skill-dev/         # skill-creator, find-skills
  career/              # career-domain skills
    ai-engineering/    # ML/AI engineering tools
    marketing/         # SEO, ads, CRO, content strategy
    pm/                # product management frameworks
    job-search/        # resume, interview, negotiation
template/               # SKILL.md template (YAML frontmatter stub)
athropic_official_docs/ # Anthropic skill authoring docs (Chinese)
input-zip/              # zipped skill packages for import (mirrors skill-main)
scripts/                # repo-level utility scripts (skill-tool.py)
skill-manager/          # local skill visualization & management platform (React + Fastify)
```

Note: counts and per-directory skill listings intentionally omitted — they change as skills are added/removed. `skill-main/INDEX.md` is the authoritative catalog.

## SKILL.md format

Every skill MUST have a `SKILL.md` with this YAML frontmatter:

```yaml
---
name: lowercase-hyphenated-name    # max 64 chars, no XML tags, no reserved words
description: Third-person description of what the skill does and when to trigger it.  # max 1024 chars
---
```

**Rules enforced by Anthropic spec:**
- `name`: lowercase letters, digits, hyphens only. Cannot contain "anthropic" or "claude".
- `description`: non-empty, third-person voice ("Processes PDFs..." not "I can help you...").
- SKILL.md body: keep under 500 lines. Split long content into separate reference files.
- File references: one level deep only from SKILL.md. Avoid nested `see X.md` chains.
- Use forward slashes in all paths, even on Windows.

## Skill file conventions

- **Progressive disclosure**: SKILL.md is the overview; detailed guides go in separate `.md` files loaded on demand.
- **Scripts**: executable helper scripts go in `scripts/` subdirectory. Prefer running scripts over having Claude generate equivalent code.
- **References**: detailed docs (API refs, examples, mappings) go in `references/` subdirectory.
- **Assets**: static resources (templates, fonts, images) go in `assets/` subdirectory.
- **Routes**: alternative entry points or workflow variants go in `routes/` subdirectory.
- Template: see `template/SKILL.md` for the minimal starting point.

## Key files to read when editing a skill

1. `skill-main/INDEX.md` — master catalog, one-line descriptions of every skill
2. `athropic_official_docs/skills_overview.md` — architecture and loading levels
3. `athropic_official_docs/best_practices.md` — writing conventions, anti-patterns, eval approach
4. `skill-main/general/office-files/docx/SKILL.md` — best example of a complex skill with scripts + references
5. `skill-main/general/collaboration/lark-base/SKILL.md` — example of Lark CLI skill with extensive references

## Dependencies

- Python skills use the standard library; some need `pypdf`, `pdfplumber`, `openpyxl`
- Office skills (docx/pptx/xlsx) use LibreOffice via their own `scripts/office/soffice.py`, and may invoke Node libraries (`docx`, `pptxgenjs`) on demand
- Lark/Feishu CLI skills require `lark-cli` installed and configured
- `skill-manager/` is a Node project with its own `package.json` and documented commands

## Skill categories overview

### General Skills

| Category | Description |
|----------|-------------|
| office-files | Document processing (docx, pdf, pptx, xlsx) |
| design | Visual design (frontend-design, canvas, gsap) |
| search | Information search & research (tavily, firecrawl, last30days) |
| dev-test | Development & testing (debug, testing, spec-driven dev) |
| writing | Writing & research (academic, SOP, humanizer) |
| audio-video | Audio & video (TTS, Remotion, GIF) |
| collaboration | Collaboration platform (Lark/Feishu CLI) |
| skill-dev | Skill development (skill-creator, find-skills) |

### Career Skills

| Category | Description |
|----------|-------------|
| ai-engineering | AI engineering (training, inference, optimization) |
| marketing | Marketing (SEO, ads, CRO, content) |
| pm | Product management (frameworks, templates, advisors) |
| job-search | Job search (resume, interview, negotiation) |

### Lark/Feishu CLI Skills

The `collaboration/` directory contains a family of Lark/Feishu CLI skills covering messaging, mail, documents, spreadsheets, slides, drive, bitable, calendar, tasks, video conferencing, whiteboard, wiki, approval and workflow helpers. The exact skill set changes over time — browse the directory or `skill-main/INDEX.md` for the current list.

## Style notes

- INDEX.md and SKILL.md descriptions are bilingual: Chinese descriptions for end-users, English for code/commands.
- Keep SKILL.md instructions concise — Claude is smart. Only document what it would miss.
- When adding a skill: create it under `skill-main/`, register it in `skill-main/INDEX.md`, and mirror the package in `input-zip/` + `input-zip/INDEX.md`.
- Use `scripts/skill-tool.py` to automate the bookkeeping: `missing` (find unregistered skills), `index-update` (register from JSON), `zip` (package missing skills), `sync-index` (mirror `input-zip/INDEX.md`), `verify` (check consistency). Run `python scripts/skill-tool.py -h` for usage.

## Skill Manager

`skill-manager/` is a local web platform (React + Fastify) for browsing, managing, and zipping the skills in `skill-main/`/`input-zip/`. It provides a skill tree, preview, zip sync, INDEX.md management, search/filter, and an AI chat backed by a Deepseek API key from the environment.

For architecture, commands, and API documentation, see `skill-manager/AGENTS.md`.
