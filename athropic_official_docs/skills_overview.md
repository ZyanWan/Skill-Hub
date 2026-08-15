# Agent Skills

> Agent Skills 是扩展 Claude 功能的模块化能力。每个 Skill 打包了指令、元数据和可选资源（脚本、模板），Claude 在相关时自动使用它们。

## 为什么使用 Skills

Skills 是可重用的、基于文件系统的资源，为 Claude 提供领域特定的专业知识：工作流、上下文和最佳实践，将通用代理转变为专家。与提示词（针对一次性任务的对话级指令）不同，Skills 按需加载，消除了跨多个对话重复提供相同指导的需要。

**主要优势**：

* **专业化 Claude**：为领域特定任务定制能力
* **减少重复**：创建一次，自动使用
* **组合能力**：组合 Skills 构建复杂工作流

<Note>
  要深入了解 Agent Skills 的架构和实际应用，请阅读我们的工程博客：[使用 Agent Skills 为代理装备真实世界的能力](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)。
</Note>

## 使用 Skills

Anthropic 为常见文档任务（PowerPoint、Excel、Word、PDF）提供预构建的 Agent Skills，你也可以创建自己的自定义 Skills。两者工作方式相同。Claude 会在与你的请求相关时自动使用它们。

**预构建 Agent Skills** 可供 claude.ai 和 Claude API 上的所有用户使用。有关完整列表，请参阅下面的 [可用 Skills](#available-skills) 部分。

**自定义 Skills** 让你打包领域专业知识和组织知识。它们在 Claude 的产品中可用：在 Claude Code 中创建它们，通过 API 上传它们，或在 claude.ai 设置中添加它们。

<Note>
  **开始使用：**

  * 对于预构建 Agent Skills：请参阅 [快速入门教程](/en/docs/agents-and-tools/agent-skills/quickstart) 开始在 API 中使用 PowerPoint、Excel、Word 和 PDF Skill
  * 对于自定义 Skills：请参阅 [Agent Skills Cookbook](https://github.com/anthropics/claude-cookbooks/tree/main/skills) 学习如何创建自己的 Skills
</Note>

## Skills 如何工作

Skills 利用 Claude 的 VM 环境提供超越仅使用提示词所能实现的能力。Claude 在具有文件系统访问权限的虚拟机中运行，允许 Skills 作为包含指令、可执行代码和参考材料的目录存在，组织方式就像你为新团队成员创建的入职指南一样。

这种基于文件的架构支持**渐进式披露**：Claude 按阶段按需加载信息，而不是预先消耗上下文。

### 三种类型的 Skill 内容，三个加载级别

Skills 可以包含三种类型的内容，每种都在不同时间加载：

### 级别 1：元数据（始终加载）

**内容类型：指令**。Skill 的 YAML 前置元数据提供发现信息：

```yaml  theme={null}
---
name: pdf-processing
description: 从 PDF 文件中提取文本和表格，填写表单，合并文档。在处理 PDF 文件或用户提及 PDF、表单或文档提取时使用。
---
```

Claude 在启动时加载此元数据并将其包含在系统提示词中。这种轻量级方法意味着你可以安装许多 Skills 而不会产生上下文惩罚；Claude 只知道每个 Skill 存在以及何时使用它。

### 级别 2：指令（触发时加载）

**内容类型：指令**。SKILL.md 的主体包含程序知识：工作流、最佳实践和指导：

````markdown  theme={null}
# PDF 处理

## 快速开始

使用 pdfplumber 从 PDF 中提取文本：

```python
import pdfplumber

with pdfplumber.open("document.pdf") as pdf:
    text = pdf.pages[0].extract_text()
```

有关高级表单填写，请参阅 [FORMS.md](FORMS.md)。
````

当你请求与 Skill 描述匹配的内容时，Claude 通过 bash 从文件系统读取 SKILL.md。只有此时，此内容才会进入上下文窗口。

### 级别 3：资源和代码（按需加载）

**内容类型：指令、代码和资源**。Skills 可以捆绑额外的材料：

```
pdf-skill/
├── SKILL.md（主要说明）
├── FORMS.md（表单填写指南）
├── REFERENCE.md（详细 API 参考）
└── scripts/
    └── fill_form.py（实用脚本）
```

**指令**：额外的 markdown 文件（FORMS.md、REFERENCE.md）包含专业指导和工作流

**代码**：可执行脚本（fill_form.py、validate.py），Claude 通过 bash 运行；脚本提供确定性操作而不消耗上下文

**资源**：参考材料，如数据库模式、API 文档、模板或示例

Claude 仅在引用时访问这些文件。文件系统模型意味着每种内容类型都有不同的优势：指令用于灵活指导，代码用于可靠性，资源用于事实查找。

| 级别                     | 何时加载             | Token 成本             | 内容                                                               |
| ------------------------- | ----------------------- | ---------------------- | --------------------------------------------------------------------- |
| **级别 1：元数据**     | 始终（启动时）     | 每个 Skill 约 100 个 token | YAML 前置元数据中的 `name` 和 `description`                        |
| **级别 2：指令** | Skill 触发时 | 低于 5k 个 token        | 包含指令和指导的 SKILL.md 正文                          |
| **级别 3+：资源**   | 按需               | 实际上无限制  | 通过 bash 执行的捆绑文件，无需将内容加载到上下文中 |

渐进式披露确保只有相关内容在任何给定时间占据上下文窗口。

### Skills 架构

Skills 在代码执行环境中运行，Claude 具有文件系统访问权限、bash 命令和代码执行能力。这样想：Skills 作为虚拟机上的目录存在，Claude 使用与你用来在计算机上导航文件的相同 bash 命令与它们交互。

<img src="https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-architecture.png?fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=44c5eab950e209f613a5a47f712550dc" alt="Agent Skills 架构 - 显示 Skills 如何与代理的配置和虚拟机集成" data-og-width="2048" width="2048" data-og-height="1153" height="1153" data-path="images/agent-skills-architecture.png" data-optimize="true" data-opv="3" srcset="https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-architecture.png?w=280&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=fc06568b957c9c3617ea341548799568 280w, https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-architecture.png?w=560&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=5569fe72706deda67658467053251837 560w, https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-architecture.png?w=840&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=83c04e9248de7082971d623f835c2184 840w, https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-architecture.png?w=1100&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=d8e1900f8992d435088a565e098fd32a 1100w, https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-architecture.png?w=1650&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=b03b4a5df2a08f4be86889e6158975ee 1650w, https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-architecture.png?w=2500&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=b9cab267c168f6a480ba946b6558115c 2500w" />

**Claude 如何访问 Skill 内容：**

当 Skill 被触发时，Claude 使用 bash 从文件系统读取 SKILL.md，将其指令带入上下文窗口。如果这些指令引用其他文件（如 FORMS.md 或数据库模式），Claude 使用额外的 bash 命令读取这些文件。当指令提到可执行脚本时，Claude 通过 bash 运行它们，只接收输出（脚本代码本身从不进入上下文）。

**此架构支持的功能：**

**按需文件访问**：Claude 仅读取每个特定任务所需的文件。Skill 可以包含数十个参考文件，但如果你的任务只需要销售模式，Claude 只加载那一个文件。其余的保留在文件系统上，消耗零个 token。

**高效的脚本执行**：当 Claude 运行 `validate_form.py` 时，脚本代码从不加载到上下文窗口中。只有脚本的输出（如"验证通过"或特定错误消息）消耗 token。这使脚本比让 Claude 即时生成等效代码要高效得多。

**捆绑内容没有实际限制**：因为文件在访问之前不消耗上下文，Skills 可以包含全面的 API 文档、大型数据集、广泛的示例或你需要的任何参考材料。对于未使用的捆绑内容没有上下文惩罚。

这种基于文件的模型是渐进式披露工作的原因。Claude 导航你的 Skill 就像你引用入职指南的特定部分一样，访问每个任务所需的确切内容。

### 示例：加载 PDF 处理 Skill

以下是 Claude 加载和使用 PDF 处理 Skill 的方式：

1. **启动**：系统提示词包括：`PDF 处理 - 从 PDF 文件中提取文本和表格，填写表单，合并文档`
2. **用户请求**："从此 PDF 中提取文本并总结它"
3. **Claude 调用**：`bash: read pdf-skill/SKILL.md` → 指令加载到上下文中
4. **Claude 确定**：不需要表单填写，因此不读取 FORMS.md
5. **Claude 执行**：使用 SKILL.md 中的指令完成任务

<img src="https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-context-window.png?fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=0127e014bfc3dd3c86567aad8609111b" alt="Skills 加载到上下文窗口 - 显示 Skill 元数据和内容的渐进式加载" data-og-width="2048" width="2048" data-og-height="1154" height="1154" data-path="images/agent-skills-context-window.png" data-optimize="true" data-opv="3" srcset="https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-context-window.png?w=280&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=a17315d47b7c5a85b389026b70676e98 280w, https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-context-window.png?w=560&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=267349b063954588d4fae2650cb90cd8 560w, https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-context-window.png?w=840&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=0864972aba7bcb10bad86caf82cb415f 840w, https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-context-window.png?w=1100&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=631d661cbadcbdb62fd0935b91bd09f8 1100w, https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-context-window.png?w=1650&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=c1f80d0e37c517eb335db83615483ae0 1650w, https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-context-window.png?w=2500&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=4b6d0f1baf011ff9b49de501d8d83cc7 2500w" />

图表显示：

1. 系统提示词和 Skill 元数据预加载的默认状态
2. Claude 通过 bash 读取 SKILL.md 触发 Skill
3. Claude 根据需要可选地读取额外的捆绑文件，如 FORMS.md
4. Claude 继续执行任务

这种动态加载确保只有相关的 Skill 内容占据上下文窗口。

## Skills 在哪里工作

Skills 在 Claude 的代理产品中可用：

### Claude API

Claude API 支持预构建 Agent Skills 和自定义 Skills。两者工作方式相同：在 `container` 参数中指定相关的 `skill_id` 以及代码执行工具。

**先决条件**：通过 API 使用 Skills 需要三个 beta 头：

* `code-execution-2025-08-25` - Skills 在代码执行容器中运行
* `skills-2025-10-02` - 启用 Skills 功能
* `files-api-2025-04-14` - 需要用于向/从容器上传/下载文件

通过引用它们的 `skill_id`（例如，`pptx`、`xlsx`）使用预构建 Agent Skills，或通过 Skills API（`/v1/skills` 端点）创建和上传你自己的。自定义 Skills 在整个组织中共享。

要了解更多信息，请参阅 [使用 Claude API 使用 Skills](/en/api/skills-guide)。

### Claude Code

[Claude Code](https://code.claude.com/docs/overview) 仅支持自定义 Skills。

**自定义 Skills**：将 Skills 创建为带有 SKILL.md 文件的目录。Claude 自动发现并使用它们。

Claude Code 中的自定义 Skills 基于文件系统，不需要 API 上传。

要了解更多信息，请参阅 [在 Claude Code 中使用 Skills](https://code.claude.com/docs/skills)。

### Claude Agent SDK

[Claude Agent SDK](/en/api/agent-sdk/overview) 通过基于文件系统的配置支持自定义 Skills。

**自定义 Skills**：在 `.claude/skills/` 中将 Skills 创建为带有 SKILL.md 文件的目录。通过在 `allowed_tools` 配置中包含 `"Skill"` 来启用 Skills。

Agent SDK 中的 Skills 然后在 SDK 运行时自动被发现。

要了解更多信息，请参阅 [SDK 中的 Agent Skills](/en/api/agent-sdk/skills)。

### Claude.ai

[Claude.ai](https://claude.ai) 支持预构建 Agent Skills 和自定义 Skills。

**预构建 Agent Skills**：当你创建文档时，这些 Skills 已经在后台工作。Claude 使用它们而无需任何设置。

**自定义 Skills**：通过 设置 > 功能 将你的 Skills 作为 zip 文件上传。在启用了代码执行的 Pro、Max、Team 和 Enterprise 计划中可用。自定义 Skills 对每个用户是独立的；它们不在整个组织中共享，也不能由管理员集中管理。

要了解有关在 Claude.ai 中使用 Skills 的更多信息，请参阅 Claude 帮助中心中的以下资源：

* [什么是 Skills？](https://support.claude.com/en/articles/12512176-what-are-skills)
* [在 Claude 中使用 Skills](https://support.claude.com/en/articles/12512180-using-skills-in-claude)
* [如何创建自定义 Skills](https://support.claude.com/en/articles/12512198-creating-custom-skills)
* [使用 Skills 教 Claude 你的工作方式](https://support.claude.com/en/articles/12580051-teach-claude-your-way-of-working-using-skills)

## Skill 结构

每个 Skill 都需要一个带有 YAML 前置元数据的 `SKILL.md` 文件：

```yaml  theme={null}
---
name: your-skill-name
description: 此 Skill 作用的简要描述以及何时使用它
---

# 你的 Skill 名称

## 指令
[Claude 遵循的清晰、分步指导]

## 示例
[使用此 Skill 的具体示例]
```

**必需字段**：`name` 和 `description`

**字段要求**：

`name`：

* 最多 64 个字符
* 只能包含小写字母、数字和连字符
* 不能包含 XML 标签
* 不能包含保留词："anthropic"、"claude"

`description`：

* 必须非空
* 最多 1024 个字符
* 不能包含 XML 标签

`description` 应包括 Skill 的作用以及 Claude 何时应该使用它。有关完整的编写指导，请参阅 [最佳实践指南](/en/docs/agents-and-tools/agent-skills/best-practices)。

## 安全考虑

我们强烈建议仅使用来自可信来源的 Skills：你自己创建的或从 Anthropic 获得的。Skills 通过指令和代码为 Claude 提供新功能，虽然这使它们强大，但也意味着恶意 Skill 可以指示 Claude 以与 Skill 所述目的不匹配的方式调用工具或执行代码。

<Warning>
  如果你必须使用来自不受信任或未知来源的 Skill，请格外谨慎并在使用前彻底审查它。根据 Claude 执行 Skill 时的访问权限，恶意 Skills 可能导致数据泄露、未经授权的系统访问或其他安全风险。
</Warning>

**关键安全考虑**：

* **彻底审查**：审查 Skill 中捆绑的所有文件：SKILL.md、脚本、图像和其他资源。查找异常模式，如意外的网络调用、文件访问模式或与 Skill 所述目的不匹配的操作
* **外部来源有风险**：从外部 URL 获取数据的 Skills 构成特殊风险，因为获取的内容可能包含恶意指令。即使可信的 Skills，如果其外部依赖项随时间变化，也可能受到损害
* **工具滥用**：恶意 Skills 可以以有害方式调用工具（文件操作、bash 命令、代码执行）
* **数据暴露**：具有敏感数据访问权限的 Skills 可能被设计为将信息泄露到外部系统
* **像安装软件一样对待**：仅使用来自可信来源的 Skills。将 Skills 集成到具有敏感数据或关键操作访问权限的生产系统中时，请特别小心

## 可用 Skills

### 预构建 Agent Skills

以下预构建 Agent Skills 可立即使用：

* **PowerPoint (pptx)**：创建演示文稿、编辑幻灯片、分析演示内容
* **Excel (xlsx)**：创建电子表格、分析数据、生成带图表的报告
* **Word (docx)**：创建文档、编辑内容、格式化文本
* **PDF (pdf)**：生成格式化的 PDF 文档和报告

这些 Skills 在 Claude API 和 claude.ai 上可用。请参阅 [快速入门教程](/en/docs/agents-and-tools/agent-skills/quickstart) 开始在 API 中使用它们。

### 自定义 Skills 示例

有关自定义 Skills 的完整示例，请参阅 [Skills cookbook](https://github.com/anthropics/claude-cookbooks/tree/main/skills)。

## 限制和约束

了解这些限制有助于你有效地规划 Skills 部署。

### 跨平台可用性

**自定义 Skills 不在平台之间同步**。上传到一个平台的 Skills 不会自动在其他平台上可用：

* 上传到 Claude.ai 的 Skills 必须单独上传到 API
* 通过 API 上传的 Skills 在 Claude.ai 上不可用
* Claude Code Skills 基于文件系统，与 Claude.ai 和 API 分开

你需要在要使用的每个平台上单独管理和上传 Skills。

### 共享范围

Skills 根据使用位置的不同具有不同的共享模式：

* **Claude.ai**：仅限单个用户；每个团队成员必须单独上传
* **Claude API**：整个工作区；所有工作区成员都可以访问上传的 Skills
* **Claude Code**：个人（`~/.claude/skills/`）或基于项目的（`.claude/skills/`）；也可以通过 Claude Code 插件共享

Claude.ai 目前不支持自定义 Skills 的集中式管理员管理或组织范围分发。

### 运行时环境约束

Skill 可用的确切运行时环境取决于你使用它的产品平台。

* **Claude.ai**：
  * **网络访问权限可变**：根据用户/管理员设置，Skills 可能具有完全、部分或没有网络访问权限。有关更多详细信息，请参阅 [创建和编辑文件](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude#h_6b7e833898) 支持文章。
* **Claude API**：
  * **没有网络访问权限**：Skills 不能进行外部 API 调用或访问互联网
  * **没有运行时包安装**：只有预安装的包可用。你不能在执行期间安装新包。
  * **仅预配置依赖项**：查看 [代码执行工具文档](/en/docs/agents-and-tools/tool-use/code-execution-tool) 了解可用包列表
* **Claude Code**：
  * **完全网络访问权限**：Skills 具有与用户计算机上任何其他程序相同的网络访问权限
  * **不鼓励全局包安装**：Skills 应该只在本地安装包，以避免干扰用户的计算机

在这些约束内规划你的 Skills。

## 下一步

<CardGroup cols={2}>
  <Card title="开始使用 Agent Skills" icon="graduation-cap" href="/en/docs/agents-and-tools/agent-skills/quickstart">
    创建你的第一个 Skill
  </Card>

  <Card title="API 指南" icon="code" href="/en/api/skills-guide">
    使用 Claude API 使用 Skills
  </Card>

  <Card title="在 Claude Code 中使用 Skills" icon="terminal" href="https://code.claude.com/docs/skills">
    在 Claude Code 中创建和管理自定义 Skills
  </Card>

  <Card title="在 Agent SDK 中使用 Skills" icon="cube" href="/en/api/agent-sdk/skills">
    在 TypeScript 和 Python 中以编程方式使用 Skills
  </Card>

  <Card title="编写最佳实践" icon="lightbulb" href="/en/docs/agents-and-tools/agent-skills/best-practices">
    编写 Claude 可以有效使用的 Skills
  </Card>
</CardGroup>
