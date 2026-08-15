# Skill 编写最佳实践

> 学习如何编写有效的 Skill，让 Claude 能够成功发现和使用它们。

优秀的 Skill 简洁、结构清晰，并经过实际使用测试。本指南提供实用的编写决策建议，帮助你编写 Claude 能够有效发现和使用的 Skill。

关于 Skill 工作原理的概念性背景，请参阅 [Skill 概述](/en/docs/agents-and-tools/agent-skills/overview)。

## 核心原则

### 简洁是关键

[上下文窗口](/en/docs/build-with-claude/context-windows) 是一种公共资源。你的 Skill 与 Claude 需要了解的所有其他内容共享上下文窗口，包括：

* 系统提示词
* 对话历史
* 其他 Skill 的元数据
* 你的实际请求

Skill 中的每个 token 并不都有直接成本。启动时，只会预加载所有 Skill 的元数据（名称和描述）。Claude 仅在 Skill 变得相关时才会读取 SKILL.md，并且仅在需要时读取其他文件。然而，SKILL.md 保持简洁仍然很重要：一旦 Claude 加载了它，每个 token 都会与对话历史和其他上下文竞争。

**默认假设**：Claude 已经非常智能

只添加 Claude 尚不了解的上下文。质疑每一条信息：

* "Claude 真的需要这个解释吗？"
* "我可以假设 Claude 知道这个吗？"
* "这段话值得消耗这些 token 吗？"

**好示例：简洁**（约 50 个 token）：

````markdown  theme={null}
## 提取 PDF 文本

使用 pdfplumber 进行文本提取：

```python
import pdfplumber

with pdfplumber.open("file.pdf") as pdf:
    text = pdf.pages[0].extract_text()
```
````

**坏示例：过于冗长**（约 150 个 token）：

```markdown  theme={null}
## 提取 PDF 文本

PDF（便携式文档格式）文件是一种常见的文件格式，包含
文本、图像和其他内容。要从 PDF 中提取文本，你需要
使用一个库。有许多可用于 PDF 处理的库，但我们
推荐使用 pdfplumber，因为它易于使用且能处理大多数情况。
首先，你需要使用 pip 安装它。然后你可以使用下面的代码...
```

简洁版本假设 Claude 知道什么是 PDF 以及库如何工作。

### 设置适当的自由度

根据任务的脆弱性和可变性匹配合适的特定性级别。

**高自由度**（基于文本的说明）：

在以下情况使用：

* 多种方法都有效
* 决策取决于上下文
* 启发式方法指导方法

示例：

```markdown  theme={null}
## 代码审查流程

1. 分析代码结构和组织
2. 检查潜在的 bug 或边界情况
3. 建议改进可读性和可维护性
4. 验证是否符合项目规范
```

**中等自由度**（带参数的伪代码或脚本）：

在以下情况使用：

* 存在首选模式
* 允许一些变化
* 配置影响行为

示例：

````markdown  theme={null}
## 生成报告

使用此模板并根据需要进行自定义：

```python
def generate_report(data, format="markdown", include_charts=True):
    # 处理数据
    # 以指定格式生成输出
    # 可选包含可视化图表
```
````

**低自由度**（特定脚本，很少或没有参数）：

在以下情况使用：

* 操作脆弱且容易出错
* 一致性至关重要
* 必须遵循特定顺序

示例：

````markdown  theme={null}
## 数据库迁移

完全按照此脚本运行：

```bash
python scripts/migrate.py --verify --backup
```

不要修改命令或添加额外的标志。
````

**类比**：将 Claude 想象成一个探索路径的机器人：

* **两侧都是悬崖的窄桥**：只有一条安全的前进路径。提供具体的护栏和精确说明（低自由度）。示例：必须按精确顺序运行的数据库迁移。
* **没有危险的开放场地**：许多路径都能成功。给出大致方向，相信 Claude 能找到最佳路线（高自由度）。示例：上下文决定最佳方法的代码审查。

### 用你计划使用的所有模型进行测试

Skill 充当模型的附加组件，因此有效性取决于底层模型。用你计划使用的所有模型测试你的 Skill。

**按模型划分的测试考虑因素**：

* **Claude Haiku**（快速、经济）：Skill 是否提供了足够的指导？
* **Claude Sonnet**（平衡）：Skill 是否清晰高效？
* **Claude Opus**（强大的推理能力）：Skill 是否避免过度解释？

对 Opus 效果完美的内容可能需要为 Haiku 提供更多细节。如果你计划在多个模型中使用你的 Skill，目标是编写对所有模型都有效的说明。

## Skill 结构

<Note>
  **YAML 前置元数据**：SKILL.md 前置元数据需要两个字段：

  `name`：

  * 最多 64 个字符
  * 只能包含小写字母、数字和连字符
  * 不能包含 XML 标签
  * 不能包含保留词："anthropic"、"claude"

  `description`：

  * 必须非空
  * 最多 1024 个字符
  * 不能包含 XML 标签
  * 应描述 Skill 的作用以及何时使用它

  有关完整的 Skill 结构详情，请参阅 [Skill 概述](/en/docs/agents-and-tools/agent-skills/overview#skill-structure)。
</Note>

### 命名规范

使用一致的命名模式，使 Skill 更易于引用和讨论。我们建议使用**动名词形式**（动词 + -ing）作为 Skill 名称，因为这清楚地描述了 Skill 提供的活动或能力。

请记住，`name` 字段只能使用小写字母、数字和连字符。

**好的命名示例（动名词形式）**：

* `processing-pdfs`
* `analyzing-spreadsheets`
* `managing-databases`
* `testing-code`
* `writing-documentation`

**可接受的替代方案**：

* 名词短语：`pdf-processing`、`spreadsheet-analysis`
* 面向动作：`process-pdfs`、`analyze-spreadsheets`

**避免**：

* 模糊名称：`helper`、`utils`、`tools`
* 过于通用：`documents`、`data`、`files`
* 保留词：`anthropic-helper`、`claude-tools`
* Skill 集合中不一致的模式

一致的命名使以下工作更容易：

* 在文档和对话中引用 Skill
* 一目了然地了解 Skill 的作用
* 组织和搜索多个 Skill
* 维护专业、有凝聚力的 Skill 库

### 编写有效的描述

`description` 字段支持 Skill 发现，应包括 Skill 的作用以及何时使用它。

<Warning>
  **始终使用第三人称**。描述被注入到系统提示词中，不一致的人称视角会导致发现问题。

  * **好**："处理 Excel 文件并生成报告"
  * **避免**："我可以帮助你处理 Excel 文件"
  * **避免**："你可以使用这个来处理 Excel 文件"
</Warning>

**具体并包含关键术语**。包括 Skill 的作用以及何时使用它的具体触发器/上下文。

每个 Skill 只有一个描述字段。描述对 Skill 选择至关重要：Claude 使用它从可能 100 多个可用 Skill 中选择正确的 Skill。你的描述必须提供足够的细节让 Claude 知道何时选择此 Skill，而 SKILL.md 的其余部分提供实现细节。

有效示例：

**PDF 处理 Skill：**

```yaml  theme={null}
description: 从 PDF 文件中提取文本和表格，填写表单，合并文档。在处理 PDF 文件或用户提及 PDF、表单或文档提取时使用。
```

**Excel 分析 Skill：**

```yaml  theme={null}
description: 分析 Excel 电子表格，创建数据透视表，生成图表。在分析 Excel 文件、电子表格、表格数据或 .xlsx 文件时使用。
```

**Git 提交助手 Skill：**

```yaml  theme={null}
description: 通过分析 git diff 生成描述性提交消息。在用户请求帮助编写提交消息或查看暂存更改时使用。
```

避免模糊描述，如：

```yaml  theme={null}
description: 帮助处理文档
```

```yaml  theme={null}
description: 处理数据
```

```yaml  theme={null}
description: 对文件执行操作
```

### 渐进式披露模式

SKILL.md 作为概述，根据需要指向详细材料，就像入职指南中的目录一样。关于渐进式披露如何工作的解释，请参阅概述中的 [Skill 工作原理](/en/docs/agents-and-tools/agent-skills/overview#how-skills-work)。

**实用指导：**

* 为获得最佳性能，保持 SKILL.md 正文在 500 行以内
* 当接近此限制时，将内容拆分为单独的文件
* 使用以下模式有效组织说明、代码和资源

#### 视觉概览：从简单到复杂

基本 Skill 从仅包含元数据和说明的 SKILL.md 文件开始：

<img src="https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-simple-file.png?fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=87782ff239b297d9a9e8e1b72ed72db9" alt="显示 YAML 前置元数据和 markdown 正文的简单 SKILL.md 文件" data-og-width="2048" width="2048" data-og-height="1153" height="1153" data-path="images/agent-skills-simple-file.png" data-optimize="true" data-opv="3" srcset="https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-simple-file.png?w=280&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=c61cc33b6f5855809907f7fda94cd80e 280w, https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-simple-file.png?w=560&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=90d2c0c1c76b36e8d485f49e0810dbfd 560w, https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-simple-file.png?w=840&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=ad17d231ac7b0bea7e5b4d58fb4aeabb 840w, https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-simple-file.png?w=1100&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=f5d0a7a3c668435bb0aee9a3a8f8c329 1100w, https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-simple-file.png?w=1650&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=0e927c1af9de5799cfe557d12249f6e6 1650w, https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-simple-file.png?w=2500&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=46bbb1a51dd4c8202a470ac8c80a893d 2500w" />

随着 Skill 的增长，你可以捆绑 Claude 仅在需要时加载的额外内容：

<img src="https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-bundling-content.png?fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=a5e0aa41e3d53985a7e3e43668a33ea3" alt="捆绑 reference.md 和 forms.md 等额外的参考文件。" data-og-width="2048" width="2048" data-og-height="1327" height="1327" data-path="images/agent-skills-bundling-content.png" data-optimize="true" data-opv="3" srcset="https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-bundling-content.png?w=280&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=f8a0e73783e99b4a643d79eac86b70a2 280w, https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-bundling-content.png?w=560&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=dc510a2a9d3f14359416b706f067904a 560w, https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-bundling-content.png?w=840&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=82cd6286c966303f7dd914c28170e385 840w, https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-bundling-content.png?w=1100&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=56f3be36c77e4fe4b523df209a6824c6 1100w, https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-bundling-content.png?w=1650&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=d22b5161b2075656417d56f41a74f3dd 1650w, https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-bundling-content.png?w=2500&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=3dd4bdd6850ffcc96c6c45fcb0acd6eb 2500w" />

完整的 Skill 目录结构可能如下所示：

```
pdf/
├── SKILL.md              # 主要说明（触发时加载）
├── FORMS.md              # 表单填写指南（按需加载）
├── reference.md          # API 参考（按需加载）
├── examples.md           # 使用示例（按需加载）
└── scripts/
    ├── analyze_form.py   # 实用脚本（执行，不加载）
    ├── fill_form.py      # 表单填写脚本
    └── validate.py       # 验证脚本
```

#### 模式 1：带参考的高级指南

````markdown  theme={null}
---
name: pdf-processing
description: 从 PDF 文件中提取文本和表格，填写表单，合并文档。在处理 PDF 文件或用户提及 PDF、表单或文档提取时使用。
---

# PDF 处理

## 快速开始

使用 pdfplumber 提取文本：
```python
import pdfplumber
with pdfplumber.open("file.pdf") as pdf:
    text = pdf.pages[0].extract_text()
```

## 高级功能

**表单填写**：有关完整指南，请参阅 [FORMS.md](FORMS.md)
**API 参考**：有关所有方法，请参阅 [REFERENCE.md](REFERENCE.md)
**示例**：有关常见模式，请参阅 [EXAMPLES.md](EXAMPLES.md)
````

Claude 仅在需要时加载 FORMS.md、REFERENCE.md 或 EXAMPLES.md。

#### 模式 2：按领域组织

对于具有多个领域的 Skill，按领域组织内容以避免加载不相关的上下文。当用户询问销售指标时，Claude 只需要读取与销售相关的模式，而不是财务或营销数据。这保持较低的 token 使用量并使上下文保持专注。

```
bigquery-skill/
├── SKILL.md（概述和导航）
└── reference/
    ├── finance.md（收入、账单指标）
    ├── sales.md（机会、管道）
    ├── product.md（API 使用、功能）
    └── marketing.md（活动、归因）
```

````markdown SKILL.md theme={null}
# BigQuery 数据分析

## 可用数据集

**财务**：收入、ARR、账单 → 请参阅 [reference/finance.md](reference/finance.md)
**销售**：机会、管道、账户 → 请参阅 [reference/sales.md](reference/sales.md)
**产品**：API 使用、功能、采用 → 请参阅 [reference/product.md](reference/product.md)
**营销**：活动、归因、邮件 → 请参阅 [reference/marketing.md](reference/marketing.md)

## 快速搜索

使用 grep 查找特定指标：

```bash
grep -i "revenue" reference/finance.md
grep -i "pipeline" reference/sales.md
grep -i "api usage" reference/product.md
```
````

#### 模式 3：条件详情

显示基本内容，链接到高级内容：

```markdown  theme={null}
# DOCX 处理

## 创建文档

使用 docx-js 创建新文档。请参阅 [DOCX-JS.md](DOCX-JS.md)。

## 编辑文档

对于简单编辑，直接修改 XML。

**有关修订追踪**：请参阅 [REDLINING.md](REDLINING.md)
**有关 OOXML 详情**：请参阅 [OOXML.md](OOXML.md)
```

Claude 仅在用户需要这些功能时才读取 REDLINING.md 或 OOXML.md。

### 避免深度嵌套引用

当从其他引用文件引用文件时，Claude 可能会部分读取文件。当遇到嵌套引用时，Claude 可能会使用 `head -100` 等命令预览内容，而不是读取整个文件，导致信息不完整。

**保持引用从 SKILL.md 只有一层深度**。所有引用文件都应直接从 SKILL.md 链接，以确保 Claude 在需要时读取完整的文件。

**坏示例：太深**：

```markdown  theme={null}
# SKILL.md
请参阅 [advanced.md](advanced.md)...

# advanced.md
请参阅 [details.md](details.md)...

# details.md
这是实际信息...
```

**好示例：一层深度**：

```markdown  theme={null}
# SKILL.md

**基本用法**：[SKILL.md 中的说明]
**高级功能**：请参阅 [advanced.md](advanced.md)
**API 参考**：请参阅 [reference.md](reference.md)
**示例**：请参阅 [examples.md](examples.md)
```

### 为较长的参考文件构建目录结构

对于超过 100 行的参考文件，在顶部包含目录。这确保 Claude 即使在使用部分读取预览时也能看到可用信息的完整范围。

**示例**：

```markdown  theme={null}
# API 参考

## 目录
- 认证和设置
- 核心方法（创建、读取、更新、删除）
- 高级功能（批量操作、webhooks）
- 错误处理模式
- 代码示例

## 认证和设置
...

## 核心方法
...
```

然后 Claude 可以根据需要读取完整文件或跳转到特定部分。

有关此基于文件的架构如何实现渐进式披露的详细信息，请参阅下面高级部分中的 [运行时环境](#runtime-environment) 部分。

## 工作流和反馈循环

### 对复杂任务使用工作流

将复杂操作分解为清晰、连续的步骤。对于特别复杂的工作流，提供一个清单，Claude 可以将其复制到响应中并在进展中勾选。

**示例 1：研究综合工作流**（适用于没有代码的 Skill）：

````markdown  theme={null}
## 研究综合工作流

复制此清单并跟踪你的进度：

```
研究进度：
- [ ] 步骤 1：阅读所有源文档
- [ ] 步骤 2：识别关键主题
- [ ] 步骤 3：交叉验证声明
- [ ] 步骤 4：创建结构化摘要
- [ ] 步骤 5：验证引用
```

**步骤 1：阅读所有源文档**

查看 `sources/` 目录中的每个文档。记录主要论点和支持证据。

**步骤 2：识别关键主题**

寻找跨来源的模式。哪些主题反复出现？来源在哪些地方一致或不一致？

**步骤 3：交叉验证声明**

对于每个主要声明，验证它是否出现在源材料中。记录哪个来源支持每个观点。

**步骤 4：创建结构化摘要**

按主题组织发现。包括：
- 主要声明
- 来自来源的支持证据
- 冲突观点（如果有）

**步骤 5：验证引用**

检查每个声明是否引用了正确的源文档。如果引用不完整，返回步骤 3。
````

此示例展示了工作流如何应用于不需要代码的分析任务。清单模式适用于任何复杂的多步骤过程。

**示例 2：PDF 表单填写工作流**（适用于带代码的 Skill）：

````markdown  theme={null}
## PDF 表单填写工作流

复制此清单并在完成项目时勾选：

```
任务进度：
- [ ] 步骤 1：分析表单（运行 analyze_form.py）
- [ ] 步骤 2：创建字段映射（编辑 fields.json）
- [ ] 步骤 3：验证映射（运行 validate_fields.py）
- [ ] 步骤 4：填写表单（运行 fill_form.py）
- [ ] 步骤 5：验证输出（运行 verify_output.py）
```

**步骤 1：分析表单**

运行：`python scripts/analyze_form.py input.pdf`

这将提取表单字段及其位置，保存到 `fields.json`。

**步骤 2：创建字段映射**

编辑 `fields.json` 为每个字段添加值。

**步骤 3：验证映射**

运行：`python scripts/validate_fields.py fields.json`

在继续之前修复任何验证错误。

**步骤 4：填写表单**

运行：`python scripts/fill_form.py input.pdf fields.json output.pdf`

**步骤 5：验证输出**

运行：`python scripts/verify_output.py output.pdf`

如果验证失败，返回步骤 2。
````

清晰的步骤防止 Claude 跳过关键验证。清单帮助 Claude 和你跟踪多步骤工作流的进度。

### 实现反馈循环

**常见模式**：运行验证器 → 修复错误 → 重复

这种模式大大提高了输出质量。

**示例 1：样式指南合规性**（适用于没有代码的 Skill）：

```markdown  theme={null}
## 内容审查流程

1. 按照 STYLE_GUIDE.md 中的指南起草内容
2. 根据清单审查：
   - 检查术语一致性
   - 验证示例遵循标准格式
   - 确认所有必需部分都存在
3. 如果发现问题：
   - 记录每个问题并附上具体部分引用
   - 修改内容
   - 再次审查清单
4. 仅在满足所有要求时才继续
5. 最终确定并保存文档
```

这展示了使用参考文档而不是脚本的验证循环模式。"验证器"是 STYLE_GUIDE.md，Claude 通过阅读和比较执行检查。

**示例 2：文档编辑流程**（适用于带代码的 Skill）：

```markdown  theme={null}
## 文档编辑流程

1. 对 `word/document.xml` 进行编辑
2. **立即验证**：`python ooxml/scripts/validate.py unpacked_dir/`
3. 如果验证失败：
   - 仔细查看错误消息
   - 修复 XML 中的问题
   - 再次运行验证
4. **仅在验证通过时才继续**
5. 重建：`python ooxml/scripts/pack.py unpacked_dir/ output.docx`
6. 测试输出文档
```

验证循环尽早发现错误。

## 内容指南

### 避免时间敏感信息

不要包含会过时的信息：

**坏示例：时间敏感**（将变得错误）：

```markdown  theme={null}
如果你在 2025 年 8 月之前执行此操作，请使用旧 API。
2025 年 8 月之后，请使用新 API。
```

**好示例**（使用"旧模式"部分）：

```markdown  theme={null}
## 当前方法

使用 v2 API 端点：`api.example.com/v2/messages`

## 旧模式

<details>
<summary>旧版 v1 API（2025-08 已弃用）</summary>

v1 API 使用：`api.example.com/v1/messages`

此端点不再受支持。
</details>
```

旧模式部分提供历史背景，而不会使主要内容混乱。

### 使用一致的术语

选择一个术语并在整个 Skill 中使用它：

**好 - 一致**：

* 始终使用 "API 端点"
* 始终使用 "字段"
* 始终使用 "提取"

**坏 - 不一致**：

* 混用 "API 端点"、"URL"、"API 路由"、"路径"
* 混用 "字段"、"框"、"元素"、"控件"
* 混用 "提取"、"拉取"、"获取"、"检索"

一致性帮助 Claude 理解和遵循说明。

## 常见模式

### 模板模式

为输出格式提供模板。根据需要将严格程度与需求相匹配。

**对于严格要求**（如 API 响应或数据格式）：

````markdown  theme={null}
## 报告结构

始终使用此确切的模板结构：

```markdown
# [分析标题]

## 执行摘要
[关键发现的一段概述]

## 关键发现
- 带有支持数据的发现 1
- 带有支持数据的发现 2
- 带有支持数据的发现 3

## 建议
1. 具体的可操作建议
2. 具体的可操作建议
```
````

**对于灵活指导**（当适应性有用时）：

````markdown  theme={null}
## 报告结构

这是一个合理的默认格式，但根据分析使用你的最佳判断：

```markdown
# [分析标题]

## 执行摘要
[概述]

## 关键发现
[根据你发现的内容调整部分]

## 建议
[针对具体情境定制]
```

根据具体分析类型调整部分。
````

### 示例模式

对于输出质量取决于查看示例的 Skill，提供输入/输出对，就像常规提示一样：

````markdown  theme={null}
## 提交消息格式

按照以下示例生成提交消息：

**示例 1：**
输入：添加了使用 JWT 令牌的用户认证
输出：
```
feat(auth): 实现基于 JWT 的认证

添加登录端点和令牌验证中间件
```

**示例 2：**
输入：修复了报告中日期显示不正确的 bug
输出：
```
fix(reports): 更正时区转换中的日期格式

在报告生成中始终使用 UTC 时间戳
```

**示例 3：**
输入：更新了依赖项并重构了错误处理
输出：
```
chore: 更新依赖项并重构错误处理

- 将 lodash 升级到 4.17.21
- 跨端点标准化错误响应格式
```

遵循此样式：type(scope): 简要描述，然后是详细说明。
````

示例帮助 Claude 比单独描述更清楚地理解所需的样式和详细程度。

### 条件工作流模式

引导 Claude 通过决策点：

```markdown  theme={null}
## 文档修改工作流

1. 确定修改类型：

   **创建新内容？** → 遵循下面的"创建工作流"
   **编辑现有内容？** → 遵循下面的"编辑工作流"

2. 创建工作流：
   - 使用 docx-js 库
   - 从头开始构建文档
   - 导出为 .docx 格式

3. 编辑工作流：
   - 解包现有文档
   - 直接修改 XML
   - 每次更改后验证
   - 完成后重新打包
```

<Tip>
  如果工作流变得庞大或复杂，步骤很多，请考虑将它们推送到单独的文件中，并告诉 Claude 根据手头的任务阅读适当的文件。
</Tip>

## 评估和迭代

### 首先构建评估

**在编写大量文档之前创建评估。** 这确保你的 Skill 解决实际问题，而不是记录想象中的问题。

**评估驱动开发：**

1. **识别差距**：在没有 Skill 的情况下，在代表性任务上运行 Claude。记录具体的失败或缺失的上下文
2. **创建评估**：构建三个测试这些差距的场景
3. **建立基线**：测量没有 Skill 时 Claude 的性能
4. **编写最少说明**：创建刚好足够的内容来解决差距并通过评估
5. **迭代**：执行评估，与基线比较，并完善

这种方法确保你解决实际问题，而不是预期可能永远不会实现的需求。

**评估结构**：

```json  theme={null}
{
  "skills": ["pdf-processing"],
  "query": "从此 PDF 文件中提取所有文本并保存到 output.txt",
  "files": ["test-files/document.pdf"],
  "expected_behavior": [
    "使用适当的 PDF 处理库或命令行工具成功读取 PDF 文件",
    "从文档的所有页面中提取文本内容，不遗漏任何页面",
    "将提取的文本以清晰、可读的格式保存到名为 output.txt 的文件"
  ]
}
```

<Note>
  此示例演示了带有简单测试标准的数据驱动评估。我们目前不提供运行这些评估的内置方式。用户可以创建自己的评估系统。评估是衡量 Skill 有效性的真实来源。
</Note>

### 与 Claude 迭代开发 Skill

最有效的 Skill 开发过程涉及 Claude 本身。与一个 Claude 实例（"Claude A"）合作创建一个将被其他实例（"Claude B"）使用的 Skill。Claude A 帮助你设计和完善说明，而 Claude B 在真实任务中测试它们。这之所以有效，是因为 Claude 模型既了解如何编写有效的代理说明，也了解代理需要什么信息。

**创建新 Skill：**

1. **在没有 Skill 的情况下完成任务**：与 Claude A 使用正常提示完成问题。在工作过程中，你会自然地提供上下文、解释偏好和分享程序知识。注意你反复提供的信息。

2. **识别可重用模式**：完成任务后，确定你提供的哪些上下文对类似的未来任务有用。

   **示例**：如果你完成了 BigQuery 分析，你可能提供了表名、字段定义、过滤规则（如"始终排除测试账户"）和常见查询模式。

3. **要求 Claude A 创建 Skill**："创建一个 Skill，捕捉我们刚刚使用的 BigQuery 分析模式。包括表模式、命名约定和关于过滤测试账户的规则。"

   <Tip>
     Claude 模型原生理解 Skill 格式和结构。你不需要特殊的系统提示或"编写 Skill"的 Skill 来让 Claude 帮助创建 Skill。只需要求 Claude 创建 Skill，它就会生成具有适当前置元数据和正文内容的正确结构化 SKILL.md 内容。
   </Tip>

4. **审查简洁性**：检查 Claude A 是否添加了不必要的解释。询问："删除关于胜率含义的解释 - Claude 已经知道那个。"

5. **改进信息架构**：要求 Claude A 更有效地组织内容。例如："组织这个，使表模式在单独的参考文件中。我们以后可能会添加更多表。"

6. **在类似任务上测试**：在相关用例上与 Claude B（加载了 Skill 的新实例）一起使用 Skill。观察 Claude B 是否能找到正确的信息、正确应用规则并成功处理任务。

7. **根据观察迭代**：如果 Claude B 遇到困难或遗漏了什么，带着具体情况返回 Claude A："当 Claude 使用这个 Skill 时，它忘记了按 Q4 日期过滤。我们应该添加一个关于日期过滤模式的部分吗？"

**迭代现有 Skill：**

改进 Skill 时，相同的分层模式继续。你在以下之间交替：

* **与 Claude A 合作**（帮助完善 Skill 的专家）
* **与 Claude B 测试**（使用 Skill 执行实际工作的代理）
* **观察 Claude B 的行为** 并将见解带回 Claude A

1. **在实际工作流中使用 Skill**：给 Claude B（加载了 Skill）实际任务，而不是测试场景

2. **观察 Claude B 的行为**：注意它在哪些地方遇到困难、成功或做出意外选择

   **示例观察**："当我要求 Claude B 提供区域销售报告时，它编写了查询但忘记了过滤测试账户，即使 Skill 提到了这个规则。"

3. **返回 Claude A 进行改进**：分享当前的 SKILL.md 并描述你观察到的内容。询问："我注意到 Claude B 在我要求提供区域报告时忘记了过滤测试账户。Skill 提到了过滤，但也许它不够突出？"

4. **审查 Claude A 的建议**：Claude A 可能建议重新组织以使规则更突出，使用更强的语言如"必须过滤"而不是"始终过滤"，或重构工作流部分。

5. **应用和测试更改**：用 Claude A 的改进更新 Skill，然后在类似请求上再次与 Claude B 测试

6. **根据使用情况重复**：当你遇到新场景时，继续这个观察-完善-测试循环。每次迭代都基于真实的代理行为改进 Skill，而不是假设。

**收集团队反馈：**

1. 与团队成员分享 Skill 并观察他们的使用
2. 询问：Skill 是否在预期时激活？说明是否清晰？缺少什么？
3. 纳入反馈以解决你自己使用模式中的盲点

**为什么这种方法有效**：Claude A 理解代理需求，你提供领域专业知识，Claude B 通过实际使用揭示差距，迭代完善基于观察到的行为而不是假设来改进 Skill。

### 观察 Claude 如何导航 Skill

在迭代 Skill 时，注意 Claude 在实践中实际如何使用它们。注意：

* **意外的探索路径**：Claude 是否以你未预料的顺序读取文件？这可能表明你的结构没有你想象的那么直观
* **遗漏的连接**：Claude 是否未能遵循对重要文件的引用？你的链接可能需要更明确或更突出
* **过度依赖某些部分**：如果 Claude 反复读取同一文件，请考虑该内容是否应该放在主要的 SKILL.md 中
* **被忽略的内容**：如果 Claude 从不访问捆绑文件，它可能是不必要的或在主要说明中信号不佳

基于这些观察而不是假设进行迭代。Skill 元数据中的 'name' 和 'description' 特别关键。Claude 在决定是否响应当前任务触发 Skill 时使用这些。确保它们清楚地描述 Skill 的作用以及何时应该使用它。

## 应避免的反模式

### 避免 Windows 风格路径

始终在文件路径中使用正斜杠，即使在 Windows 上：

* ✓ **好**：`scripts/helper.py`、`reference/guide.md`
* ✗ **避免**：`scripts\helper.py`、`reference\guide.md`

Unix 风格路径在所有平台上都有效，而 Windows 风格路径在 Unix 系统上会导致错误。

### 避免提供太多选项

除非必要，否则不要呈现多种方法：

````markdown  theme={null}
**坏示例：太多选择**（令人困惑）：
"你可以使用 pypdf，或 pdfplumber，或 PyMuPDF，或 pdf2image，或..."

**好示例：提供默认值**（带有逃生舱口）：
"使用 pdfplumber 进行文本提取：
```python
import pdfplumber
```

对于需要 OCR 的扫描 PDF，请改用 pdf2image 和 pytesseract。"
````

## 高级：带有可执行代码的 Skill

以下部分侧重于包含可执行脚本的 Skill。如果你的 Skill 仅使用 markdown 说明，请跳至 [有效 Skill 的检查清单](#checklist-for-effective-skills)。

### 解决问题，不要推卸

为 Skill 编写脚本时，处理错误条件而不是推卸给 Claude。

**好示例：显式处理错误**：

```python  theme={null}
def process_file(path):
    """处理文件，如果不存在则创建它。"""
    try:
        with open(path) as f:
            return f.read()
    except FileNotFoundError:
        # 创建带有默认内容的文件而不是失败
        print(f"找不到文件 {path}，创建默认值")
        with open(path, 'w') as f:
            f.write('')
        return ''
    except PermissionError:
        # 提供替代方案而不是失败
        print(f"无法访问 {path}，使用默认值")
        return ''
```

**坏示例：推卸给 Claude**：

```python  theme={null}
def process_file(path):
    # 只是失败，让 Claude 自己解决
    return open(path).read()
```

配置参数也应该有正当理由并记录在案，以避免"巫毒常量"（Ousterhout 定律）。如果你不知道正确的值，Claude 如何确定它？

**好示例：自文档化**：

```python  theme={null}
# HTTP 请求通常在 30 秒内完成
# 较长的超时时间考虑了慢速连接
REQUEST_TIMEOUT = 30

# 三次重试平衡了可靠性与速度
# 大多数间歇性故障在第二次重试时解决
MAX_RETRIES = 3
```

**坏示例：魔法数字**：

```python  theme={null}
TIMEOUT = 47  # 为什么是 47？
RETRIES = 5   # 为什么是 5？
```

### 提供实用脚本

即使 Claude 可以编写脚本，预制脚本也有优势：

**实用脚本的好处**：

* 比生成的代码更可靠
* 节省 token（不需要在上下文中包含代码）
* 节省时间（不需要代码生成）
* 确保跨使用的一致性

<img src="https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-executable-scripts.png?fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=4bbc45f2c2e0bee9f2f0d5da669bad00" alt="将可执行脚本与说明文件一起捆绑" data-og-width="2048" width="2048" data-og-height="1154" height="1154" data-path="images/agent-skills-executable-scripts.png" data-optimize="true" data-opv="3" srcset="https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-executable-scripts.png?w=280&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=9a04e6535a8467bfeea492e517de389f 280w, https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-executable-scripts.png?w=560&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=e49333ad90141af17c0d7651cca7216b 560w, https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-executable-scripts.png?w=840&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=954265a5df52223d6572b6214168c428 840w, https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-executable-scripts.png?w=1100&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=2ff7a2d8f2a83ee8af132b29f10150fd 1100w, https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-executable-scripts.png?w=1650&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=48ab96245e04077f4d15e9170e081cfb 1650w, https://mintcdn.com/anthropic-claude-docs/4Bny2bjzuGBK7o00/images/agent-skills-executable-scripts.png?w=2500&fit=max&auto=format&n=4Bny2bjzuGBK7o00&q=85&s=0301a6c8b3ee879497cc5b5483177c90 2500w" />

上图显示了可执行脚本如何与说明文件一起工作。说明文件（forms.md）引用脚本，Claude 可以在不将内容加载到上下文中的情况下执行它。

**重要区别**：在你的说明中明确 Claude 应该：

* **执行脚本**（最常见）："运行 `analyze_form.py` 提取字段"
* **将其作为参考阅读**（用于复杂逻辑）："有关字段提取算法，请参阅 `analyze_form.py`"

对于大多数实用脚本，执行是首选，因为它更可靠和高效。有关脚本执行如何工作的详细信息，请参阅下面的 [运行时环境](#runtime-environment) 部分。

**示例**：

````markdown  theme={null}
## 实用脚本

**analyze_form.py**：从 PDF 中提取所有表单字段

```bash
python scripts/analyze_form.py input.pdf > fields.json
```

输出格式：
```json
{
  "field_name": {"type": "text", "x": 100, "y": 200},
  "signature": {"type": "sig", "x": 150, "y": 500}
}
```

**validate_boxes.py**：检查重叠的边界框

```bash
python scripts/validate_boxes.py fields.json
# 返回："OK" 或列出冲突
```

**fill_form.py**：将字段值应用到 PDF

```bash
python scripts/fill_form.py input.pdf fields.json output.pdf
```
````

### 使用视觉分析

当输入可以渲染为图像时，让 Claude 分析它们：

````markdown  theme={null}
## 表单布局分析

1. 将 PDF 转换为图像：
   ```bash
   python scripts/pdf_to_images.py form.pdf
   ```

2. 分析每页图像以识别表单字段
3. Claude 可以直观地看到字段位置和类型
````

<Note>
  在此示例中，你需要编写 `pdf_to_images.py` 脚本。
</Note>

Claude 的视觉能力有助于理解布局和结构。

### 创建可验证的中间输出

当 Claude 执行复杂的开放式任务时，它可能会犯错误。"计划-验证-执行"模式通过让 Claude 首先以结构化格式创建计划，然后在执行前用脚本验证该计划来尽早发现错误。

**示例**：想象要求 Claude 根据电子表格更新 PDF 中的 50 个表单字段。没有验证，Claude 可能会引用不存在的字段、创建冲突值、遗漏必填字段或错误地应用更新。

**解决方案**：使用上面显示的工作流模式（PDF 表单填写），但添加一个中间 `changes.json` 文件，在应用更改之前进行验证。工作流变为：分析 → **创建计划文件** → **验证计划** → 执行 → 验证。

**为什么这种模式有效：**

* **尽早发现错误**：验证在应用更改之前发现问题
* **机器可验证**：脚本提供客观验证
* **可逆计划**：Claude 可以在不接触原件的情况下迭代计划
* **清晰的调试**：错误消息指向具体问题

**何时使用**：批量操作、破坏性更改、复杂验证规则、高风险操作。

**实现提示**：使验证脚本具有详细的特定错误消息，如"找不到字段 'signature_date'。可用字段：customer_name、order_total、signature_date_signed"，以帮助 Claude 修复问题。

### 包依赖

Skill 在具有平台特定限制的代码执行环境中运行：

* **claude.ai**：可以从 npm 和 PyPI 安装包并从 GitHub 仓库拉取
* **Anthropic API**：没有网络访问权限，也没有运行时包安装

在 SKILL.md 中列出所需的包，并在 [代码执行工具文档](/en/docs/agents-and-tools/tool-use/code-execution-tool) 中验证它们是否可用。

### 运行时环境

Skill 在具有文件系统访问权限、bash 命令和代码执行能力的代码执行环境中运行。有关此架构的概念性解释，请参阅概述中的 [Skill 架构](/en/docs/agents-and-tools/agent-skills/overview#the-skills-architecture)。

**这如何影响你的编写：**

**Claude 如何访问 Skill：**

1. **元数据预加载**：启动时，所有 Skill 的 YAML 前置元数据中的名称和描述都加载到系统提示词中
2. **按需读取文件**：Claude 使用 bash Read 工具在需要时从文件系统访问 SKILL.md 和其他文件
3. **高效执行脚本**：可以通过 bash 执行实用脚本，而无需将其完整内容加载到上下文中。只有脚本的输出消耗 token
4. **大文件没有上下文惩罚**：参考文件、数据或文档在实际读取之前不消耗上下文 token

* **文件路径很重要**：Claude 像文件系统一样导航你的 Skill 目录。使用正斜杠（`reference/guide.md`），而不是反斜杠
* **文件命名要描述性**：使用指示内容的名称：`form_validation_rules.md`，而不是 `doc2.md`
* **为发现而组织**：按领域或功能组织目录结构
  * 好：`reference/finance.md`、`reference/sales.md`
  * 坏：`docs/file1.md`、`docs/file2.md`
* **捆绑综合资源**：包含完整的 API 文档、广泛的示例、大型数据集；访问前没有上下文惩罚
* **对确定性操作优先使用脚本**：编写 `validate_form.py` 而不是要求 Claude 生成验证代码
* **明确执行意图**：
  * "运行 `analyze_form.py` 提取字段"（执行）
  * "有关提取算法，请参阅 `analyze_form.py`"（作为参考阅读）
* **测试文件访问模式**：通过使用真实请求测试来验证 Claude 是否可以导航你的目录结构

**示例：**

```
bigquery-skill/
├── SKILL.md（概述，指向参考文件）
└── reference/
    ├── finance.md（收入指标）
    ├── sales.md（管道数据）
    └── product.md（使用分析）
```

当用户询问收入时，Claude 读取 SKILL.md，看到对 `reference/finance.md` 的引用，并调用 bash 仅读取该文件。sales.md 和 product.md 文件保留在文件系统上，在需要之前消耗零上下文 token。这种基于文件的模型是实现渐进式披露的原因。Claude 可以导航并选择性加载每个任务所需的确切内容。

有关技术架构的完整详细信息，请参阅 Skill 概述中的 [Skill 工作原理](/en/docs/agents-and-tools/agent-skills/overview#how-skills-work)。

### MCP 工具引用

如果你的 Skill 使用 MCP（模型上下文协议）工具，请始终使用完全限定的工具名称以避免"找不到工具"错误。

**格式**：`ServerName:tool_name`

**示例**：

```markdown  theme={null}
使用 BigQuery:bigquery_schema 工具检索表模式。
使用 GitHub:create_issue 工具创建问题。
```

其中：

* `BigQuery` 和 `GitHub` 是 MCP 服务器名称
* `bigquery_schema` 和 `create_issue` 是这些服务器中的工具名称

没有服务器前缀，Claude 可能无法找到工具，特别是当有多个 MCP 服务器可用时。

### 避免假设工具已安装

不要假设包可用：

````markdown  theme={null}
**坏示例：假设已安装**：
"使用 pdf 库处理文件。"

**好示例：明确依赖关系**：
"安装所需包：`pip install pypdf`

然后使用它：
```python
from pypdf import PdfReader
reader = PdfReader("file.pdf")
```"
````

## 技术说明

### YAML 前置元数据要求

SKILL.md 前置元数据需要具有特定验证规则的 `name` 和 `description` 字段：

* `name`：最多 64 个字符，只能使用小写字母/数字/连字符，无 XML 标签，无保留词
* `description`：最多 1024 个字符，非空，无 XML 标签

有关完整的结构详细信息，请参阅 [Skill 概述](/en/docs/agents-and-tools/agent-skills/overview#skill-structure)。

### Token 预算

为获得最佳性能，保持 SKILL.md 正文在 500 行以内。如果你的内容超过此限制，请使用前面描述的渐进式披露模式将其拆分为单独的文件。有关架构详细信息，请参阅 [Skill 概述](/en/docs/agents-and-tools/agent-skills/overview#how-skills-work)。

## 有效 Skill 的检查清单

在分享 Skill 之前，请验证：

### 核心质量

* [ ] 描述具体并包含关键术语
* [ ] 描述包括 Skill 的作用以及何时使用它
* [ ] SKILL.md 正文在 500 行以内
* [ ] 额外的详细信息在单独的文件中（如果需要）
* [ ] 没有时间敏感信息（或在"旧模式"部分中）
* [ ] 整个 Skill 使用一致的术语
* [ ] 示例具体，不是抽象的
* [ ] 文件引用只有一层深度
* [ ] 适当使用渐进式披露
* [ ] 工作流有清晰的步骤

### 代码和脚本

* [ ] 脚本解决问题而不是推卸给 Claude
* [ ] 错误处理显式且有帮助
* [ ] 没有"巫毒常量"（所有值都有正当理由）
* [ ] 所需包在说明中列出并验证为可用
* [ ] 脚本有清晰的文档
* [ ] 没有 Windows 风格路径（全部正斜杠）
* [ ] 关键操作的验证/验证步骤
* [ ] 质量关键任务包含反馈循环

### 测试

* [ ] 至少创建了三个评估
* [ ] 用 Haiku、Sonnet 和 Opus 测试过
* [ ] 用真实使用场景测试过
* [ ] 纳入了团队反馈（如果适用）

## 下一步

<CardGroup cols={2}>
  <Card title="开始使用 Agent Skills" icon="rocket" href="/en/docs/agents-and-tools/agent-skills/quickstart">
    创建你的第一个 Skill
  </Card>

  <Card title="在 Claude Code 中使用 Skills" icon="terminal" href="https://code.claude.com/docs/skills">
    在 Claude Code 中创建和管理 Skills
  </Card>

  <Card title="在 Agent SDK 中使用 Skills" icon="cube" href="/en/api/agent-sdk/skills">
    在 TypeScript 和 Python 中以编程方式使用 Skills
  </Card>

  <Card title="使用 API 使用 Skills" icon="code" href="/en/api/skills-guide">
    以编程方式上传和使用 Skills
  </Card>
</CardGroup>
