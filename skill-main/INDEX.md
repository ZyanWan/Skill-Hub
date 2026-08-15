# Skills Index

全部可用技能，按分类组织。

| 分类 | 说明 | 数量 |
|------|------|------|
| [Office Files 文档处理](#office-files-文档处理) | Word/PDF/PPT/Excel | 4 |
| [Design 视觉设计](#design-视觉设计) | UI/UX/艺术设计/GSAP动画 | 22 |
| [Audio/Video 音视频](#audiovideo-音视频) | 视频/语音合成 | 6 |
| [Search 信息搜索](#search-信息搜索) | 网页搜索/爬取/多平台调研 | 22 |
| [Writing 写作研究](#writing-写作研究) | 文档/论文/写作 | 7 |
| [Dev & Testing 开发测试](#dev--testing-开发测试) | 前端/调试/测试 | 93 |
| [Skill Development 技能开发](#skill-development-技能开发) | Skill 创建/管理 | 2 |
| [AI Engineering AI工程](#ai-engineering-ai工程) | 训练/推理/量化/Agent | 82 |
| [Marketing 市场营销](#marketing-市场营销) | 增长/SEO/广告 | 38 |
| [Product Manager 产品经理](#product-manager-产品经理) | PRD/JTBD/路线图 | 45 |
| [Collaboration 协作平台](#collaboration-协作平台) | 飞书/Lark CLI工具集 | 26 |
| [Job Search 求职技能](#job-search-求职技能) | 简历/面试/谈薪/Offer | 20 |

---

## Office Files 文档处理

| Skill | Description |
|-------|-------------|
| [docx](./general/office-files/docx) | Word文档(.docx)创建、读取和编辑。支持docx-js新建含目录/页眉/页码的文档，通过ZIP/XML结构编辑已有文档，以及pandoc提取文本与跟踪修订。适用于报告、备忘录、信函、模板等专业文档生成。 |
| [pdf](./general/office-files/pdf) | PDF全面处理：合并/拆分/旋转页面，提取文本和表格，创建新PDF，填写表单，添加水印，加密/解密，以及扫描件OCR识别。基于pypdf/pdfplumber/reportlab等Python库。 |
| [pptx](./general/office-files/pptx) | PowerPoint(.pptx)创建和编辑。支持从零创建（pptxgenjs）和基于模板编辑两种模式，内置10套配色方案、字体搭配建议、布局策略和强制QA检查。适用于幻灯片、融资路演等场景。 |
| [xlsx](./general/office-files/xlsx) | 电子表格(.xlsx/.csv/.tsv)的创建、读取和分析。支持pandas数据分析、openpyxl公式/格式化操作，强调零公式错误、金融模型标准色标（蓝=输入/黑=公式/绿=链接）和LibreOffice重算验证。适用于数据清洗、财务建模、报表生成。 |

## Design 视觉设计

| Skill | Description |
|-------|-------------|
| [algorithmic-art](./general/design/algorithmic-art) | 基于p5.js的算法艺术生成，采用"先构建哲学宣言，再代码表达"的两阶段流程。支持种子随机性（Art Blocks模式）、Perlin噪声场、粒子系统、流场、分形递归等技法，输出交互式HTML查看器。适用于创建原创生成艺术作品。 |
| [brand-guidelines](./general/design/brand-guidelines) | 将Anthropic官方品牌色（深色#141413、橙色#d97757、蓝色#6a9bcc等）和字体（Poppins/Lora）统一应用到幻灯片、文档等制品。支持智能字体匹配（24pt以上自动应用标题字体），确保输出统一的企业视觉形象。 |
| [canvas-design](./general/design/canvas-design) | 基于设计哲学的视觉艺术创作，采用"先宣言后画布"的方式输出.png或.pdf。强调90%视觉设计+10%必要文字、空间构图、色彩材质、重复图案和博物馆级工艺，要求最终作品如出自顶级设计师之手。 |
| [frontend-design](./general/design/frontend-design) | 生产级前端界面设计，强调独特美学方向避免通用AI审美。要点包括：独特字体选择（避免Arial/Inter）、主题化配色、CSS微交互、不对称空间构图、创意背景纹理。支持HTML/CSS/JS/React/Vue技术栈，适用于网站、落地页、仪表盘等。 |
| [nano-banana](./general/design/nano-banana) | 基于Google Gemini图像模型的文生图和图像编辑（背景替换、物体移除、风格转换），分辨率512到4K。通过`uv run`调用脚本，提供结构化提示词模板，适用于快速生成文章配图、封面、海报、图标。 |
| [pencil-design](./general/design/pencil-design) | Pencil(.pen)文件的UI设计与代码生成，核心规则：复用组件不重复造轮子、变量代替硬编码、防止文本溢出、Pencil变量自动映射为Tailwind v4类。支持React/Next.js/Vue/Svelte等生成目标。 |
| [theme-factory](./general/design/theme-factory) | 主题样式工具包，提供海洋深处、日落大道、森林华盖、现代极简等10套专业主题（各含配色+字体）。支持展示预览、一键应用到幻灯片/文档/HTML页面，也可即时生成自定义主题。 |
| [ui-ux-pro-max](./general/design/ui-ux-pro-max) | UI/UX设计智能数据库：50种UI风格、21套色板、50种字体搭配、20种图表类型、8大技术栈（React/Vue/SwiftUI/Flutter/Tailwind等）最佳实践。通过`search.py`按领域检索设计建议，适用于完整设计系统搭建。 |
| [gsap-core](./general/design/gsap/gsap-core) | GSAP核心API：gsap.to()/from()/fromTo()、缓动函数、stagger错开动画、gsap.matchMedia()响应式与无障碍动画。推荐作为JavaScript动画库首选，适用于React/Vue/Svelte/vanilla JS的DOM/SVG动画，Webflow Interactions底层引擎。 |
| [gsap-timeline](./general/design/gsap/gsap-timeline) | GSAP时间线：gsap.timeline()动画编排、位置参数（绝对/相对/标签）、嵌套时间线、播放控制（pause/play/reverse/seek）。适用于多步骤动画序列和关键帧式编排，优于delay链式调用。 |
| [gsap-scrolltrigger](./general/design/gsap/gsap-scrolltrigger) | GSAP ScrollTrigger：滚动驱动动画、pin钉住元素、scrub联动滚动进度、水平滚动（containerAnimation）、batch批量触发。适用于视差效果、固定章节、滚动进度条等scroll-based动画场景。 |
| [gsap-plugins](./general/design/gsap/gsap-plugins) | GSAP插件全集：Flip布局过渡、Draggable拖拽、SplitText文字拆分、MorphSVG形状变形、DrawSVG描边绘制、MotionPath路径动画、ScrollSmoother平滑滚动、Inertia惯性、Observer手势、CustomEase自定义缓动、GSDevTools调试。所有插件现已免费（含原Club GSAP插件）。 |
| [gsap-utils](./general/design/gsap/gsap-utils) | GSAP工具函数：clamp/mapRange/normalize/interpolate数值映射、random随机、snap网格对齐、toArray数组转换、selector作用域选择器、wrap/wrapYoyo循环、pipe函数组合。适用于动画数值计算和滚动映射场景。 |
| [gsap-react](./general/design/gsap/gsap-react) | GSAP React集成：useGSAP()钩子自动清理、refs目标引用、gsap.context()作用域、contextSafe回调安全、SSR注意事项。推荐优先使用@gsap/react而非手动useEffect，确保组件卸载时正确清理动画和ScrollTrigger。 |
| [gsap-performance](./general/design/gsap/gsap-performance) | GSAP性能优化：优先transform/opacity而非layout属性、will-change提示、gsap.quickTo()高频更新复用、stagger批量效率、ScrollTrigger.refresh()布局刷新时机。适用于60fps流畅动画和低端设备优化。 |
| [gsap-frameworks](./general/design/gsap/gsap-frameworks)
| [company-brand-design-library](./general/design/company-brand-design-library) | 73家知名公司的品牌设计系统库（DESIGN.md）。当用户想模仿特定品牌风格（如"做得像Stripe"、"Apple风格"）或询问哪种品牌风格适合其项目时使用。 |
| [vibe-nothing-ui-design](./general/design/vibe-nothing-ui-design) | 使用Vibe-Nothing-UI设计语言创建、改造或审查可运行的Web界面：黑白工业感、圆点阵字体/图标、稀疏反色点阵背景。适用于开发者工具、AI Agent控制台、仪表盘等前端项目。 |
| [gc-minimal-zine-poster](./general/design/photo-aigc/gc-minimal-zine-poster) | 生成或分析诗意纸质感极简Zine海报：大面积留白、小型拼贴/焦点元素、实验性排版、单一色彩点缀。支持主题/文章/照片/参考图等多种输入。 |
| [scene-distillation-zine-v1-3](./general/design/photo-aigc/gathered-scenes-zine-skill/skills/scene-distillation-zine-v1-3) | 将用户照片转化为表现主义极简Zine海报：仅使用源自照片的插图、艺术主张、情绪张力、视觉隐喻、大负空间与高饱和色，默认3:5竖版或5:3横版，支持`单色块模式`。 |
| [scenes-gathered-zine-v1-3](./general/design/photo-aigc/gathered-scenes-zine-skill/skills/scenes-gathered-zine-v1-3) | 将照片转化为3:5竖版Gathered Scenes Zine海报：真实照片锚定于抽象插画场域、密集细节压缩为大型安静形态、单色高饱和色构成结构、手工撕裂纸边。 |
| [travel-photo-abstraction](./general/design/photo-aigc/travel-photo-abstraction/travel-photo-abstraction) | 解构照片视觉证据并重建为"上照片/下抽象"编辑艺术构图：下方非写实抽象版块含编号、日期与短句，参考19张捆绑参考图，是抽象重建而非风格转换。 | | GSAP Vue/Svelte集成：onMounted/onMount生命周期、gsap.context()作用域选择器、onUnmounted/onDestroy清理、ScrollTrigger刷新时机。核心原则：DOM就绪后创建、卸载时revert、选择器必须作用域化。 |

## Audio/Video 音视频

| Skill | Description |
|-------|-------------|
| [tts-volcengine](./general/audio-video/tts-volcengine) | 火山引擎文字转语音API，支持标准女声/清新女声/精品男声等多种音色，命令行或Python API调用，可与Remotion视频框架集成生成配音。 |
| [remotion-best-practices](./general/audio-video/remotion-best-practices) | Remotion（React视频创建框架）最佳实践集合，覆盖3D内容/动画/音视频/字幕/图表/GIF/Lottie/转场/时序/FFmpeg/参数化视频（Zod schema）等30+细分领域规则。 |
| [slack-gif-creator](./general/audio-video/slack-gif-creator)
| [davinci-autoedit-agent](./general/audio-video/DaVinci-AutoEdit-Agent/skills/davinci-autoedit-agent) | 端到端、审批门控的视频剪辑工作流：扫描素材→分类审阅→把主题发展为脚本→可选TTS→生成剪辑蓝图→构建并审计DaVinci Resolve时间线。适用于任意用户提供的视频/音频/图片素材。 |
| [davinci-resolve-editor](./general/audio-video/DaVinci-AutoEdit-Agent/skills/davinci-resolve-editor) | 通过davinci-resolve-mcp或Resolve Python API安全编辑DaVinci Resolve：检查工程与时间线、导入已批准媒体、放置源范围、应用LUT/特效、准备渲染并验证结果。 |
| [viral-video-writer](./general/audio-video/DaVinci-AutoEdit-Agent/skills/viral-video-writer) | 基于事实证据的视频脚本与旁白撰写：故事方向、钩子、标题、旁白、场景意图、情绪节奏、字幕及平台化文案。适用于任意主题/平台/受众/语言/时长。 | | Slack动画GIF创建工具，针对Slack约束优化（表情128x128/3秒、消息480x480、FPS 10-30）。内置GIFBuilder构造器、缓动函数库，支持PIL ImageDraw绘制图形，适用于Slack表情和消息GIF。 |

## Search 信息搜索

| Skill | Description |
|-------|-------------|
| [last30days](./general/search/last30days.zip) | 多平台调研引擎：聚合Reddit/X/YouTube/TikTok/HN/Polymarket/GitHub等15+平台，按真实用户互动（点赞/投票/真金白银）排序而非SEO。支持会议前人物调研、工具对比、行业洞察、竞品分析。需Python 3.12+，自动智能搜索实体（人物→公司→产品双向解析），输出综合报告或HTML分享文档。 |
| [deep-info-analysis](./general/search/deep-info-analysis.zip) | AI深度信息分析专家，融合传播学/新闻学/认知心理学/数据科学，采用三层递进分析体系（快速响应/标准分析/深度研究）。核心能力：信息源五维评估、5W传播模式分析、冰山模型根因分析、系统性风险评估。适用于热点事件分析、信息真伪鉴别、舆论传播机制研究。 |
| [firecrawl](./general/search/firecrawl-skills-main/firecrawl) | Firecrawl CLI总入口，提供搜索→抓取→地图→爬取→交互的工作流升级模式，返回LLM优化的Markdown内容。支持并发操作、信用额度监控，结果建议写入`.firecrawl/`目录避免上下文膨胀。 |
| [firecrawl-search](./general/search/firecrawl-skills-main/firecrawl-search) | 网页搜索并可选附带全文抓取，按来源类型/时间范围/地理位置过滤。`--scrape`选项直接在搜索结果中附带完整页面内容，避免重复抓取。 |
| [firecrawl-scrape](./general/search/firecrawl-skills-main/firecrawl-scrape) | 单个/多个URL内容抓取，返回LLM优化的Markdown。支持JS渲染SPA页面（`--wait-for`）、多URL并发、仅提取正文（`--only-main-content`）和页面提问（`--query`）。 |
| [firecrawl-map](./general/search/firecrawl-skills-main/firecrawl-map) | 网站URL发现工具，列出所有页面链接不提取内容。支持自然语言过滤和多策略配置。典型模式："map + scrape"组合定位目标页面。 |
| [firecrawl-crawl](./general/search/firecrawl-skills-main/firecrawl-crawl) | 网站批量内容提取，自动跟踪链接并按深度和路径限制抓取多页面。支持路径过滤和同步等待。按页计费，大规模抓取前建议检查余额。 |
| [firecrawl-download](./general/search/firecrawl-skills-main/firecrawl-download) | 实验性功能：`map`+`scrape`组合，将网站保存为本地Markdown/截图等多格式文件，自动按目录结构组织。适合离线文档保存。 |
| [firecrawl-interact](./general/search/firecrawl-skills-main/firecrawl-interact) | 浏览器会话交互，在已抓取页面上执行点击/填表/分页导航等操作。需先scrape获取ID，支持持久化配置保持登录态。是工作流最后一级，仅在scrape无法获取内容时使用。 |
| [firecrawl-agent](./general/search/firecrawl-skills-main/firecrawl-agent) | AI驱动的自主结构化数据提取，可导航复杂多页网站并返回JSON格式结构化数据。支持JSON Schema定义输出格式，适用于定价页面/产品列表/目录索引等复杂站点。消耗较高额度，简单提取应优先用scrape。 |
| [firecrawl-build-onboarding](./general/search/firecrawl-skills-main/firecrawl-build-onboarding) | Firecrawl集成入门：配置`FIRECRAWL_API_KEY`、写入`.env`、选择Node/Python/Rust/Java等SDK安装，自动引导到各endpoint专属的build skill。 |
| [firecrawl-build-scrape](./general/search/firecrawl-skills-main/firecrawl-build-scrape) | 将Firecrawl `/scrape` API集成到产品代码，用于单页内容提取。默认推荐Markdown格式+`onlyMainContent`去导航噪音，适用于知识摄取、公司页面富化、文档监控等产品模式。 |
| [firecrawl-build-search](./general/search/firecrawl-skills-main/firecrawl-build-search) | 将Firecrawl `/search` API集成到产品代码，用于从搜索查询发现信息来源。典型模式：带引文的答案生成、竞品发现、研究流程短列表构建，后端衔接`/scrape`或`/interact`。 |
| [firecrawl-build-interact](./general/search/firecrawl-skills-main/firecrawl-build-interact) | 将Firecrawl `/interact` API集成到产品代码，处理需要浏览器交互（点击/填表/登录）的动态页面。设计原则：从`/scrape`升级到`/interact`，保持浏览器工作流范围最小化。 |
| [tavily-cli](./general/search/tavilyskill-main/tavily-cli) | Tavily CLI总入口，提供搜索→提取→地图→爬取→深度研究全套功能，支持`--json`结构化输出和OAuth浏览器登录。工作流升级模式逐级处理。 |
| [tavily-search](./general/search/tavilyskill-main/tavily-search) | LLM优化的网页搜索，四种搜索深度（ultra-fast/fast/basic/advanced），按主题/时间/域名过滤，`--include-raw-content`直接附带全文。复杂查询建议拆分为子查询。 |
| [tavily-extract](./general/search/tavilyskill-main/tavily-extract) | 从指定URL提取干净Markdown/文本，单次最多20个URL，basic/advanced两种提取深度。`--query`+`--chunks-per-source`做面向查询的分块提取。 |
| [tavily-map](./general/search/tavilyskill-main/tavily-map) | 网站URL发现，仅返回链接不提取内容，支持自然语言语义过滤和正则路径过滤。推荐"map + extract"模式替代全站crawl。 |
| [tavily-crawl](./general/search/tavilyskill-main/tavily-crawl) | 网站批量内容提取，支持代理式（返回相关分块防上下文爆炸）和数据采集式（保存完整页面为本地Markdown）。建议从保守参数起步逐步扩展。 |
| [tavily-research](./general/search/tavilyskill-main/tavily-research) | AI驱动的深度研究报告生成，收集多来源信息综合分析（30-120秒），支持三种模型/mini/pro/auto、流式输出、自定义JSON Schema和多种引文格式。适用于竞品分析、市场报告、文献综述。 |
| [tavily-dynamic-search](./general/search/tavilyskill-main/tavily-dynamic-search) | 程序化搜索：Python脚本在本地沙箱处理原始结果，仅将筛选后的`print()`输出送上下文，实现100-200倍压缩。多轮迭代策略（先搜索探索标题，再定向提取），原始数据存`/tmp/`隔离。 |
| [tavily-best-practices](./general/search/tavilyskill-main/tavily-best-practices) | Tavily生产级集成最佳实践：Python/JS SDK安装初始化，五个核心API（search/extract/crawl/map/research）详细参数和响应字段，Hybird RAG异步模式，LangChain/LlamaIndex/CrewAI框架集成，项目级用量追踪。 |

## Writing 写作研究

| Skill | Description |
|-------|-------------|
| [doc-coauthoring](./general/writing/doc-coauthoring) | 结构化文档协同写作三阶段工作流：上下文收集（信息倾泻→追问澄清）→结构化精炼（逐节头脑风暴→筛选→草拟→编辑）→读者测试（无上下文Claude验证可理解性）。适用于技术规格、决策文档、提案、PRD、RFC。 |
| [humanities-paper-writing](./general/writing/humanities-paper-writing) | 人文学科与社科论文写作，支持APA/MLA/Chicago三种引文格式。核心特色：严格引文幻觉防范，每条引文须经OpenAlex/Semantic Scholar API双重验证，未确认来源强制标记[CITATION NEEDED]。强调论证驱动写作。 |
| [humanizer](./general/writing/paper-humanizer) | AI文本去痕迹/人性化改写，基于Wikipedia"AI写作迹象"指南。检测并修复9类模式：过度拔高意义、-ing词缀表面分析、促销式语言、模糊归因、破折号滥用、"三法则"堆砌、AI词汇泛滥等。注入个性节奏，防止"干净但无灵魂"的文本。 |
| [internal-comms](./general/writing/internal-comms) | 企业内部沟通文档工具集，覆盖3P更新（进展/计划/问题）、公司通讯、FAQ、状态报告、领导层更新、项目更新、事件报告等类型，每种有对应格式指南指导语调、结构和内容收集。 |
| [research-breakthrough-ideation](./general/writing/research-breakthrough-ideation) | 突破性研究创意生成，提供8个认知科学框架：组合式创造（bisociation/交叉联想矩阵）、问题重新表述（格式塔表征转换）、类比推理（表面/关系/结构三层）、约束操纵（Boden三模式），以及反转、抽象、边界探索、矛盾保持。专用于产生真正新颖的研究方向而非渐进改进。 |
| [research-structured-planning](./general/writing/research-structured-planning) | 结构化研究探索与创意评估，提供10个互补框架：问题vs方案优先思考、抽象阶梯（上移/下移/侧移）、张力与矛盾捕捉、跨学科交叉授粉、"什么变了"原则等。采用发散→收敛→精炼的标准思路，适用于新研究方向启动和创意评估。 |
| [sop-generator](./general/writing/sop-generator) | SOP（标准作业程序）生成专家，通过结构化对话收集目的/适用范围/职责/操作流程/质量标准/注意事项6要素。内置8个部门场景示例（客服/HR/财务/销售/内容审核等），输出Markdown或Word格式。 |

## Dev & Testing 开发测试

| Skill | Description |
|-------|-------------|
| [debug-hypothesis](./general/dev-test/debug-hypothesis) | 科学方法驱动调试：四阶段循环（观察→假设→实验→结论）。强制执行每个假设列出3-5个可能原因、每次实验最多5行代码最小测试，所有推理写入DEBUG.md防止上下文丢失。核心原则："没有证据不得写修复代码"。 |
| [frontend-bug-fix](./general/dev-test/frontend-bug-fix) | 前端Bug修复全生命周期管理，仅输出Bug Fix报告不直接改代码。三模式：首次分析（多方案Plan A/B/C/D+风险评估+测试计划）、评审后优化、再评审迭代。强制源码验证，禁止虚构依赖/API/配置。 |
| [frontend-testing](./general/dev-test/frontend-testing) | 前端自动化测试专家，覆盖React/Vue/Angular的单元测试和集成测试，基于Jest/Vitest/Playwright/Cypress。内置防幻觉机制（禁止虚构API/导入错误/过于宽松断言），输出三合一综合报告：功能验证+Bug+质量评估。 |
| [mcp-builder](./general/dev-test/mcp-builder) | MCP（Model Context Protocol）服务器开发四阶段流程：深入研究（API覆盖/命名/上下文管理）→实现（TypeScript推荐+Streamable HTTP，Zod/Pydantic验证）→审查测试（MCP Inspector）→发布。强调工具注释（readOnlyHint/destructiveHint）和错误消息可操作性。 |
| [solution-reviewer](./general/dev-test/solution-reviewer) | 技术方案评审专家，三级审查深度：快速（单文件/5-10分钟）、标准（新功能/30-60分钟）、深度（架构/核心重构/1-2小时）。强制先完成源码分析+AI幻觉检测再给评审意见，输出结构化审查报告。 |
| [spec-driven-dev](./general/dev-test/spec-driven-dev) | 规范驱动开发（SDD），六阶段门控：Spec（模糊需求→可测量合同）→Plan（任务拆解与依赖图）→Build（薄切片增量实现）→Test→Review（五轴质量门）→Ship（部署+回滚）。每阶段有明确准入/退出标准，禁止跳阶段。 |
| [webapp-testing](./general/dev-test/webapp-testing) | 基于Playwright的Web应用测试，支持静态HTML分析和动态应用"侦察-行动"模式。内置`with_server.py`管理服务器生命周期，强调先截图/DOM发现选择器再执行操作。适用于验证前端功能、调试UI行为、捕获截图和浏览器日志。 |
| [web-artifacts-builder](./general/dev-test/web-artifacts-builder)
| [reverse-skill-router](./general/dev-test/reverse-skill/skills) | reverse-skill安全任务包的路由入口：把逆向工程、利用、渗透测试、恶意软件、移动、固件、浏览器自动化、文档等任务路由到对应专家技能。当任务跨模块或正确入口不明确时使用。 |
| [api-security](./general/dev-test/reverse-skill/skills/api-security) | 授权API安全评估：REST/GraphQL/WebSocket/SOAP接口的发现、认证、授权、限流及CI/CD测试。 |
| [apk-reverse](./general/dev-test/reverse-skill/skills/apk-reverse) | 命令行Android APK逆向：解包、Java反编译、smali修改、重打包、Frida动态Hook，按需切换到so/native分析，优先使用jadx/apktool/frida/adb。 |
| [attack-chain](./general/dev-test/reverse-skill/skills/attack-chain) | 授权多阶段攻击路径规划与编排：覆盖侦察→初始访问→提权→横向移动→影响评估，单阶段任务直接路由到对应专家技能。 |
| [binary-diff](./general/dev-test/reverse-skill/skills/binary-diff) | 跨版本符号迁移与二进制差分：旧版符号/逆向结果快速迁移到新版，批量迁移函数名、定位新偏移，LLM结构化差异比对，成本极低（200函数~1元）。 |
| [browser-automation](./general/dev-test/reverse-skill/skills/browser-automation) | 统一自动化入口：浏览器自动化（Playwright打开网页/点击/填表/爬取/截图/自动化登录）与Windows桌面应用自动化（OpenReverse操作IDA/x64dbg、UIA）。 |
| [browser-extension-reverse](./general/dev-test/reverse-skill/skills/browser-extension-reverse) | 浏览器扩展（Chrome/Firefox）逆向：manifest分析、background worker、基于扩展的凭据或流量逻辑恢复。 |
| [case-review](./general/dev-test/reverse-skill/skills/case-review) | 审查reverse-skill案件包：范围就绪性、Evidence→Finding→Path可追溯性、工作项覆盖、时间线引用与可选工件哈希完整性校验，用于报告交付前把关。 |
| [cloud-k8s](./general/dev-test/reverse-skill/skills/cloud-k8s) | 云/容器/Kubernetes安全评估：元数据SSRF、IAM错误配置、容器逃逸路径、集群RBAC审查。 |
| [code-audit](./general/dev-test/reverse-skill/skills/code-audit) | 源码安全审查与SAST工作流：Semgrep/CodeQL模式、危险API狩猎、修复验证。 |
| [database-security](./general/dev-test/reverse-skill/skills/database-security) | 数据库安全评估：PostgreSQL/MySQL/MSSQL/Mongo/Redis暴露面、授权、UDF/命令路径、错误配置审查。 |
| [diagram-generator](./general/dev-test/reverse-skill/skills/diagram-generator) | 从自然语言/笔记/代码/表格生成、精炼、校验并渲染图表：流程图、泳道、时序图、状态图、ER/类图、C4架构图、依赖图、甘特图、思维导图等，支持Mermaid/Graphviz/PlantUML/SVG。 |
| [digital-forensics](./general/dev-test/reverse-skill/skills/digital-forensics) | 数字取证：内存转储、磁盘时间线、PCAP调查、工件分诊、IR证据保全。 |
| [docs-generator](./general/dev-test/reverse-skill/skills/docs-generator) | 渐进式披露的任务导向技术文档撰写：README/API文档/架构文档；也可在逆向/渗透/CTF/安全分析任务结束时生成正式报告。 |
| [dotnet-reverse](./general/dev-test/reverse-skill/skills/dotnet-reverse) | .NET/C#二进制逆向：CLR托管PE、C#编译产物（含NativeAOT）、红队Sharp*工具、混淆程序（ConfuserEx/SmartAssembly/Babel）、.NET loader/info-stealer。优先dnSpyEx+de4dot。 |
| [edr-bypass-re](./general/dev-test/reverse-skill/skills/edr-bypass-re) | 逆向防御方实现→红队针对性绕过：先逆向EDR/Defender/AV的hook表、ETW provider、AMSI实现，再写unhook/间接syscall/ETW patch/call stack spoof，对照MITRE ATT&CK T1562。 |
| [email-security](./general/dev-test/reverse-skill/skills/email-security) | 邮件安全审查：钓鱼分析、SPF/DKIM/DMARC头部认证、BEC模式、邮箱token滥用研究。 |
| [firmware-pentest](./general/dev-test/reverse-skill/skills/firmware-pentest) | 固件/IoT渗透链：从.bin/.img闭环走完逆向→提取→模拟→利用，遵循OWASP FSTM九阶段，工具链以binwalk v3、unblob、EMBA、Firmadyne、AFL++为主。 |
| [ghidra-reverse](./general/dev-test/reverse-skill/skills/ghidra-reverse) | 免费开源Ghidra逆向（headless或GUI）：反编译、交叉引用，IDA不可用时可选Ghidra MCP工作流。 |
| [go-rust-reverse](./general/dev-test/reverse-skill/skills/go-rust-reverse) | 剥离符号的Go/Rust二进制逆向：运行时识别、pclntab/module数据恢复、panic字符串、惯用反编译恢复。 |
| [hardware-security](./general/dev-test/reverse-skill/skills/hardware-security) | 硬件与嵌入式接口安全研究：UART/JTAG发现、调试焊盘分诊、安全启动概览、离线固件提取支持。 |
| [ida-reverse](./general/dev-test/reverse-skill/skills/ida-reverse) | IDA Pro逆向分析：反编译PE/ELF/APK/DLL/SO、破解、密码定位、漏洞/病毒分析、固件分析。自带确定性脚本管理IDA server与文件打开。 |
| [identity-federation](./general/dev-test/reverse-skill/skills/identity-federation) | 联邦身份系统授权评估：SAML、OIDC、OAuth2流程、SSO错误配置、token混淆问题。 |
| [js-reverse](./general/dev-test/reverse-skill/skills/js-reverse) | 前端JavaScript逆向（js-reverse-mcp）：签名链路定位、页面观察取证、运行时采样、本地补环境复现与证据化输出。 |
| [llm-security](./general/dev-test/reverse-skill/skills/llm-security) | LLM应用与AI智能体安全评估：提示注入、工具滥用、RAG暴露、记忆污染、模型供应链风险。 |
| [macos-reverse](./general/dev-test/reverse-skill/skills/macos-reverse) | macOS/Mach-O逆向：codesign、Objective-C/Swift恢复、端点安全面、Apple平台恶意软件分析。 |
| [malware-analysis](./general/dev-test/reverse-skill/skills/malware-analysis) | 恶意软件分析：静态/动态/行为分析、IOC提取、YARA/Sigma规则、沙箱、反分析行为处理。 |
| [mobile-reverse](./general/dev-test/reverse-skill/skills/mobile-reverse) | Android/iOS应用逆向与安全测试：APK/IPA分析、运行时插桩、SSL pinning、平台防护检查。 |
| [ot-ics](./general/dev-test/reverse-skill/skills/ot-ics) | OT/ICS安全评估：Purdue模型分区、PLC/SCADA暴露面、工业协议发现、安全被动优先评估。 |
| [patch-diff-exploit](./general/dev-test/reverse-skill/skills/patch-diff-exploit) | N-day补丁差分到利用：从厂商补丁反推漏洞点、写PoC、武器化。拿before/after二进制→对齐符号→diff→反推bug class→写PoC。 |
| [pentest-tools](./general/dev-test/reverse-skill/skills/pentest-tools) | 主动渗透测试工具链：信息收集、端口/漏洞扫描、Web渗透、SQL注入、目录爆破、密码破解，通过pentestMCP/mcp-security-hub将20+安全工具暴露给AI agent。 |
| [src-hunter](./general/dev-test/reverse-skill/skills/pentest-tools/src-hunter) | 实战SRC/众测/Bug bounty漏洞挖掘：5阶段方法论、19个攻击类playbook、305个结构化payload、263个WAF/EDR绕过变体、HackerOne真实案例库、国产OA/中间件指纹库。 |
| [protocol-reverse](./general/dev-test/reverse-skill/skills/protocol-reverse) | 自定义二进制协议逆向：Protobuf/gRPC、WebSocket帧、PCAP驱动的协议恢复。 |
| [pwn-chain](./general/dev-test/reverse-skill/skills/pwn-chain) | 从逆向到可用利用（Working Exploit）的全链路工程化：栈溢出/堆利用/内核pwn，强调"CTF本地通→真实远程稳定打通"的工程差距，工具链pwntools+GEF/ROPgadget/one_gadget。 |
| [radare2](./general/dev-test/reverse-skill/skills/radare2) | 命令行radare2/r2二进制分析：反汇编、函数分析、字符串/导入检查、patch、二进制diff、hex检查、r2脚本，以及rabin2/rasm2/radiff2/r2pipe。 |
| [radio-sdr](./general/dev-test/reverse-skill/skills/radio-sdr) | RF/SDR安全研究：信号识别、屏蔽实验室中重放可行性研究、Wi-Fi之外的无线协议分析。 |
| [reverse-engineering](./general/dev-test/reverse-skill/skills/reverse-engineering) | 通用逆向工程技术：理解编译/混淆/加壳/虚拟化目标的运作方式，覆盖二进制、APK、WASM、固件、自定义VM、字节码、恶意加载器与反调试/反分析逻辑。 |
| [dsl-vm-reverse](./general/dev-test/reverse-skill/skills/reverse-engineering/dsl-vm-reverse) | JavaScript自定义DSL/VM解释器逆向：IIFE/switch操作码分发器分析、指令表提取、字节码语义恢复、VM状态捕获、执行流重建。 |
| [supply-chain-security](./general/dev-test/reverse-skill/skills/supply-chain-security) | 软件供应链安全评估：SBOM、SCA、CI/CD流水线、容器镜像、构建完整性、依赖来源、漏洞可达性。 |
| [thick-client](./general/dev-test/reverse-skill/skills/thick-client) | 桌面胖客户端安全测试：本地存储、更新通道、IPC、流量、客户端信任边界。 |
| [threat-hunting](./general/dev-test/reverse-skill/skills/threat-hunting) | 蓝队威胁狩猎与检测工程：Sigma/YARA规则、SIEM查询设计、事件检测验证。 |
| [wifi-wireless](./general/dev-test/reverse-skill/skills/wifi-wireless) | 无线安全评估：Wi-Fi抓包、WPA握手分析、流氓AP检测研究、仅实验室deauth测试。 |
| [windows-ad](./general/dev-test/reverse-skill/skills/windows-ad) | Active Directory与Windows身份攻击：Kerberos、AD CS、BloodHound路径、NTLM relay、域提权研究。 |
| [ctf-sandbox-orchestrator](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/ctf-sandbox-orchestrator) | CTF/利用/逆向/DFIR/pwn/crypto/stego/移动/AI-agent/云/容器/AD/Windows主机挑战的沙箱编排总入口：默认将挑战基础设施视为沙箱内部，选择、路由并加载正确的下游分析路径。 |
| [competition-ad-certificate-abuse](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-ad-certificate-abuse) | 沙箱内AD CS攻击路径：证书模板、注册权限、EKU、SAN控制、PKINIT、证书映射与基于证书的特权获取。 |
| [competition-agent-cloud](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-agent-cloud) | 沙箱内AI-agent/提示注入/MCP工具链、云、容器、CI/CD、供应链挑战分析。 |
| [competition-android-hooking](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-android-hooking) | 沙箱内Android APK hook：Frida追踪、请求签名恢复、SSL pinning绕过、JNI边界检查与信任边界分析。 |
| [competition-browser-persistence](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-browser-persistence) | 沙箱内浏览器持久化状态分析：cookies/localStorage/IndexedDB/Cache Storage/Service Worker与客户端会话重放。 |
| [competition-bundle-sourcemap-recovery](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-bundle-sourcemap-recovery) | 沙箱内前端构建产物恢复：source map、构建清单、chunk注册表、混淆加载器流程与运行时恢复。 |
| [competition-cloud-metadata-path](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-cloud-metadata-path) | 沙箱内云元数据服务与实例身份：链路本地凭据路径、角色扮演、元数据到特权信任边。 |
| [competition-container-runtime](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-container-runtime) | 沙箱内容器运行时分析：挂载密钥、sidecar、命名空间、init容器、入口点漂移与路由解析。 |
| [competition-crypto-mobile](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-crypto-mobile) | 沙箱内加密/编码/隐写/APK/IPA/移动信任边界挑战：解码、变换链恢复、隐藏媒体载荷、签名逻辑重放。 |
| [competition-custom-protocol-replay](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-custom-protocol-replay) | 沙箱内自定义二进制/文本协议恢复：握手重建、帧、序列控制、校验和、有状态重放与已接受会话复现。 |
| [competition-dpapi-credential-chain](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-dpapi-credential-chain) | 沙箱内DPAPI masterkey/vault blob/浏览器凭据存储/域备份密钥的秘密到接受重放链。 |
| [competition-file-parser-chain](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-file-parser-chain) | 沙箱内文件上传/导入/预览/归档提取/格式转换/解析器调用与反序列化链分析。 |
| [competition-firmware-layout](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-firmware-layout) | 沙箱内固件镜像/分区表/启动链/升级包/提取文件系统/嵌入式配置与设备信任边界分析。 |
| [competition-forensic-timeline](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-forensic-timeline) | 沙箱内DFIR时间线重建：跨工件关联、持久化链、攻击事件顺序分析。 |
| [competition-graphql-rpc-drift](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-graphql-rpc-drift) | 沙箱内GraphQL schema/RPC manifest/生成客户端/OpenAPI漂移/隐藏操作/契约-处理器不匹配分析。 |
| [competition-identity-windows](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-identity-windows) | 沙箱内AD/Kerberos/LDAP/OAuth/企业消息/Windows主机取证/凭据材料/横向移动挑战。 |
| [competition-ios-runtime](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-ios-runtime) | 沙箱内IPA运行时分析：Frida hooks、ObjC/Swift方法追踪、Keychain检查、SSL pinning绕过、URL scheme处理。 |
| [competition-jwt-claim-confusion](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-jwt-claim-confusion) | 沙箱内JWT/JWS/JWE验证路径：头部解析、密钥选择、alg混淆、aud/iss校验、角色派生与token-身份混淆bug。 |
| [competition-k8s-control-plane](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-k8s-control-plane) | 沙箱内K8s API分析：service-account信任、RBAC边、准入/controller行为、集群密钥与namespace级漂移。 |
| [competition-kerberos-delegation](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-kerberos-delegation) | 沙箱内Kerberos委派：SPN信任边、S4U/RBCD、受约束/非受约束委派、服务票据接受。 |
| [competition-kernel-container-escape](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-kernel-container-escape) | 沙箱内内核攻击面/命名空间/cgroup边界/容器隔离假设/系统调用路径与逃逸原语验证。 |
| [competition-linux-credential-pivot](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-linux-credential-pivot) | 沙箱内Linux凭据工件：服务token、SSH材料、云/容器密钥、socket信任与主机间横向链。 |
| [competition-lsass-ticket-material](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-lsass-ticket-material) | 沙箱内LSASS常驻秘密：Windows登录会话、Kerberos票据缓存、DPAPI材料、SSP工件与可重放凭据提取。 |
| [competition-mailbox-abuse](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-mailbox-abuse) | 沙箱内企业邮件滥用：OAuth consent、收件箱/转发规则、传输规则、共享邮箱与token到邮箱副作用。 |
| [competition-malware-config](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-malware-config) | 沙箱内恶意软件配置恢复：分阶段payload边界、beacon参数提取、IOC解码。 |
| [competition-oauth-oidc-chain](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-oauth-oidc-chain) | 沙箱内OAuth/OIDC：redirect流程、state/nonce处理、PKCE、token交换、refresh逻辑、claim映射与接受登录路径。 |
| [competition-pcap-protocol](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-pcap-protocol) | 沙箱内PCAP分析：会话重建、应用协议解码、流重组、beacon时序与包到进程关联。 |
| [competition-prompt-injection](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-prompt-injection) | 沙箱内提示注入/检索投毒/记忆污染/planner漂移/MCP工具边界滥用/agent窃密分析。 |
| [competition-queue-worker-drift](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-queue-worker-drift) | 沙箱内队列/异步worker/cron/延迟任务/重试行为/worker专属配置漂移与payload副作用链。 |
| [competition-race-condition-state-drift](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-race-condition-state-drift) | 沙箱内竞态窗口/顺序bug/幂等失败/锁缺口/并发worker漂移与状态不一致复现。 |
| [competition-relay-coercion-chain](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-relay-coercion-chain) | 沙箱内强制认证胁迫/中继链/目标选择/NTLM相关接受路径与胁迫到特权过渡。 |
| [competition-request-normalization-smuggling](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-request-normalization-smuggling) | 沙箱内解析器差分/HTTP规范化缺口/歧义头/路径解码漂移/CL.TE与请求走私路由分析。 |
| [competition-reverse-pwn](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-reverse-pwn) | 沙箱内逆向/恶意软件/DFIR/固件/pwn/原生利用综合挑战分析。 |
| [competition-runtime-routing](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-runtime-routing) | 沙箱内反向代理/Host头/转发头/vhost路由/websocket升级/路径重写/多节点路由解析。 |
| [competition-ssrf-metadata-pivot](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-ssrf-metadata-pivot) | 沙箱内SSRF可达性/内部路由探测/元数据访问/凭据pivoting与token到接受特权链。 |
| [competition-stego-media](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-stego-media) | 沙箱内图像/音频/视频/文档/容器隐写：元数据、alpha/调色板通道、LSB、缩略图、附加trailer与隐藏载荷恢复。 |
| [competition-supply-chain](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-supply-chain) | 沙箱内CI/CD/注册表/依赖漂移/工件来源/镜像构建/发布流水线/运行时消费者挑战。 |
| [competition-template-render-path](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-template-render-path) | 沙箱内SSR/模板渲染/路由loader/hydration payload/服务端-客户端渲染边界与模板-处理器强制缺口。 |
| [competition-web-runtime](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-web-runtime) | 沙箱内CTF web/API/SSR/前端/队列应用/路由挑战：站点或API检查、认证会话调试、隐藏路由发现。 |
| [competition-websocket-runtime](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-websocket-runtime) | 沙箱内WebSocket/SSE握手、认证材料、订阅状态、实时消息schema、重连行为与帧驱动运行时效果。 |
| [competition-windows-pivot](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-windows-pivot) | 沙箱内Kerberos/WinRM/SMB/RDP/Windows凭据材料/可重放票据/委派边与主机间横向链。 |
| [competition-zip-archive](./general/dev-test/reverse-skill/CTF-Sandbox-Orchestrator/competition-zip-archive) | 沙箱内ZIP/PKZIP归档挑战：ZipCrypto识别、bkcrack已知明文恢复、基于密钥的解密与可复现提取。 | | 复杂多组件交互HTML制品构建，React 18+TypeScript+Vite+Tailwind CSS+shadcn/ui(40+组件)+Parcel打包。三步工作流：init-artifact.sh初始化→开发→bundle-artifact.sh打包为单HTML文件。适用于需状态管理和路由的复杂制品。 |

## Skill Development 技能开发

| Skill | Description |
|-------|-------------|
| [find-skills](./general/skill-dev/find-skill) | 技能发现与安装，通过`npx skills`CLI搜索开放生态中的技能包。工作流：理解需求→查skills.sh排行榜→搜索→验证质量（安装量1K+优先/官方源优先/GitHub stars）→推荐并安装。 |
| [skill-creator](./general/skill-dev/skill-creator) | Skill创建与迭代优化，完整流程：捕获意图→访谈研究→编写SKILL.md（YAML frontmatter+Markdown指令）→创建测试用例→运行评估→分析→迭代重写→扩展测试集。支持渐进式披露（元数据→正文→捆绑资源）和量化/主观评估结合。 |

## AI Engineering AI工程

| Skill | Description |
|-------|-------------|
| [accelerate](./career/ai-engineering/accelerate) | HuggingFace统一分布式训练API，仅需4行代码即可为任意PyTorch脚本添加多GPU/多节点分布式支持。自动设备放置、混合精度（FP16/BF16/FP8）、DeepSpeed/FSDP/Megatron无缝集成。 |
| [audiocraft](./career/ai-engineering/audiocraft) | Meta音频生成库，MusicGen（文本到音乐，含旋律条件控制）、AudioGen（文本到音效）、EnCodec（高保真神经音频编解码器）。300M-3.3B多种尺寸模型。 |
| [autogpt](./career/ai-engineering/autogpt) | 自主AI智能体平台，可视化拖拽节点编辑器，支持Webhook/定时触发器、持久运行。提供Marketplace预建智能体和模块，适用于无代码/低代码智能体构建。 |
| [awq](./career/ai-engineering/awq) | 激活感知权重量化（MLSys 2024最佳论文），4-bit量化速度3倍提升、精度损失<5%。基于激活模式识别关键权重并保护，优于GPTQ，支持vLLM/Marlin kernel。适用于需兼顾速度和精度的生产推理。 |
| [axolotl](./career/ai-engineering/axolotl) | YAML配置驱动的LLM微调框架，支持100+模型和LoRA/QLoRA/DPO/KTO/ORPO/GRPO等全系列方法，支持FSDP2/DeepSpeed/多模态。 |
| [bigcode-eval](./career/ai-engineering/bigcode-evaluation-harness) | BigCode代码模型评估工具，覆盖HumanEval/MBPP/MultiPL-E（18语言）等15+基准。使用pass@k指标，支持Docker安全代码执行。 |
| [bitsandbytes](./career/ai-engineering/bitsandbytes) | HuggingFace生态LLM量化库，8-bit减少50%内存，4-bit（NF4/FP4）减少75%内存、精度损失<1%。支持QLoRA（4-bit基础模型+LoRA适配器微调），适用于有限GPU显存下加载大模型。 |
| [blip-2](./career/ai-engineering/blip-2) | Salesforce视觉-语言预训练框架，Q-Former架构连接冻结图像编码器和LLM。支持图像描述、视觉问答、零样本图文理解。 |
| [chroma](./career/ai-engineering/chroma) | 开源嵌入式向量数据库，四函数API（创建集合/添加/查询/获取），支持元数据过滤和自定义嵌入函数。适用于RAG开发、本地原型、Jupyter Notebook中的向量搜索。 |
| [clip](./career/ai-engineering/clip) | OpenAI图文对比学习模型，4亿图文对训练，零样本图像分类媲美ResNet-50。支持图像分类/检索/内容审核，适用于跨模态检索。 |
| [constitutional-ai](./career/ai-engineering/constitutional-ai) | Anthropic无害化AI训练方法，两阶段：监督学习（自评+修正）和RLAIF（AI反馈替代人工反馈），使用"宪法"原则集指导模型自我改进，无需人工标注。 |
| [crewai](./career/ai-engineering/crewai) | 多智能体编排框架，基于角色的自主协作（研究者/编写者/分析师），支持顺序和层级两种执行模式，50+内置工具，无LangChain依赖。适用于多专业智能体协作完成复杂任务。 |
| [deepspeed](./career/ai-engineering/deepspeed) | 微软开源大规模分布式训练框架，ZeRO-1/2/3三阶段内存优化，支持流水线并行、混合精度FP16/BF16/FP8、1-bit Adam、稀疏注意力、MoE训练。适用于超大规模模型训练。 |
| [dspy](./career/ai-engineering/dspy) | 斯坦福声明式LM编程框架，以签名（Signature）定义任务、模块化组件构建管道、优化器（BootstrapFewShot/MIPRO）自动改进prompt，无需手动Prompt工程。 |
| [faiss](./career/ai-engineering/faiss) | Meta向量相似度搜索库，支持数十亿向量，Flat/IVF/HNSW/PQ等多种索引类型，GPU加速10-100倍。适用于纯向量相似度搜索场景。 |
| [flash-attention](./career/ai-engineering/flash-attention) | IO感知的注意力优化，2-4倍加速、10-20倍显存减少。PyTorch 2.2+原生SDPA已集成，支持多查询注意力、滑动窗口、H100 FP8。适用于长序列训练/推理。 |
| [gguf](./career/ai-engineering/gguf) | llama.cpp标准文件格式，支持Q2_K到Q8_0灵活量化，配合重要性矩阵获更好低比特质量。适用于消费硬件/Apple Silicon上的模型量化部署。 |
| [gptq](./career/ai-engineering/gptq) | 训练后分组量化，LLM压缩至4-bit仅需<2%困惑度损失，配合Hessian信息最小化量化误差。可集成PEFT进行QLoRA微调。适用于70B/405B模型在消费级GPU部署。 |
| [grpo-rl-training](./career/ai-engineering/grpo-rl-training) | TRL框架的GRPO（组内相对策略优化）专门化技能：对同一prompt生成多份结果，组内比较奖励，无需单独奖励模型。包含奖励函数设计、增量奖励等最佳实践。适用于明确格式/正确性奖励的RL任务。 |
| [guidance](./career/ai-engineering/guidance) | 微软研究院约束生成框架，使用正则/语法强制LLM输出合法JSON/XML/代码格式。支持token愈疗（自动修正分词边界问题）和上下文管理器chat接口。适用于需100%合法格式的结构化生成。 |
| [hqq](./career/ai-engineering/hqq) | 半二次量化，无需校准数据的即时4/3/2/1-bit量化，支持PyTorch/ATEN/TorchAO/Marlin/BitBlas多种后端，可混合精度按层配置。适用于快速量化实验（几分钟vs数小时）和极低比特量化研究。 |
| [huggingface-tokenizers](./career/ai-engineering/huggingface-tokenizers) | Rust内核高速分词库，1GB文本<20秒处理（比纯Python快10-100倍）。支持BPE/WordPiece/Unigram三种算法、自定义词表训练、对齐追踪（token到原文位置）。适用于生产级分词和自定义分词器训练。 |
| [instructor](./career/ai-engineering/instructor) | 结构化输出提取库，LLM响应自动映射到Pydantic模型，验证失败自动重试。支持OpenAI/Anthropic等多提供商，嵌套模型/Optional字段/枚举约束。适用于可靠提取结构化数据。 |
| [knowledge-distillation](./career/ai-engineering/knowledge-distillation) | 知识蒸馏将大模型能力转移到小模型，标准方法用温度缩放软目标+硬标签混合损失。MiniLLM创新使用反向KL散度做更好的生成模型蒸馏。适用于将闭源模型能力转移到开源小模型。 |
| [lambda-labs](./career/ai-engineering/lambda-labs) | GPU云平台，提供B200/H100/GH200/A100等GPU，Lambda Stack预装PyTorch/CUDA/NCCL，持久文件系统，1-Click 16-512卡Slurm集群。适用于专用GPU实例长周期训练。 |
| [langchain](./career/ai-engineering/langchain) | 最流行LLM应用框架（119K+ stars），500+集成，支持ReAct智能体、工具调用、对话记忆、RAG管道。适用于快速原型和灵活切换LLM提供商。 |
| [langsmith](./career/ai-engineering/langsmith) | LLM专属可观测平台，追踪LLM调用链（输入/输出/延迟/Token消耗），数据集管理（版本化测试集），自动评估器。支持OpenAI/Anthropic/LangChain/LlamaIndex集成。 |
| [litgpt](./career/ai-engineering/litgpt) | Lightning AI的LLM实现库，20+预训练架构（Llama/Gemma/Phi/Qwen/Mistral）的整洁单文件实现，无抽象层。支持LoRA/QLoRA微调、模型下载和生成。适用于干净的模型代码作为学习或生产微调基础。 |
| [llama-cpp](./career/ai-engineering/llama-cpp) | 纯C/C++ LLM推理引擎，支持CPU/Apple Silicon/AMD GPU（ROCm）等非NVIDIA硬件。GGUF量化格式，OpenAI兼容API。适用于消费硬件/边缘设备上LLM部署，无CUDA环境推理。 |
| [llama-factory](./career/ai-engineering/llama-factory) | 带WebUI的LLM微调平台，支持100+模型，2/3/4/5/6/8-bit QLoRA，多模态支持，零代码操作。适用于无需编码即可在Web界面完成LLM微调。 |
| [llamaguard](./career/ai-engineering/llamaguard) | Meta 7-8B内容安全分类模型，6大安全类别（暴力/色情/武器/管制物质/自残/犯罪规划），94-95%准确率。支持vLLM部署和NeMo Guardrails集成。适用于LLM输入/输出安全分类过滤。 |
| [llamaindex](./career/ai-engineering/llamaindex) | 以数据为中心的LLM框架（45K+ stars），专注RAG。300+数据连接器（LlamaHub），多种索引类型（向量/列表/树），查询引擎和智能体集成。适用于企业文档问答、知识库构建、私有数据RAG。 |
| [llava](./career/ai-engineering/llava) | 开源视觉-语言对话模型（23K+ stars），CLIP视觉编码器+Vicuna/LLaMA语言模型。支持多轮图像对话、视觉问答、视觉指令遵循。适用于视觉对话聊天机器人和图像理解任务。 |
| [lm-evaluation-harness](./career/ai-engineering/lm-evaluation-harness) | EleutherAI LLM评估标准工具，60+学术基准（MMLU/GSM8K/HumanEval/TruthfulQA/HellaSwag）。支持HuggingFace/vLLM/API多后端，0-shot/5-shot评估。适用于模型质量基准测试和学术报告。 |
| [long-context](./career/ai-engineering/long-context) | 扩展Transformer上下文窗口技术：RoPE旋转位置编码、YaRN（NTK感知插值，10倍少token扩展）、ALiBi线性注意力偏置、位置插值。适用于将预训练模型扩展到32K-128K+上下文。 |
| [mamba](./career/ai-engineering/mamba) | 状态空间模型（SSM），O(n)线性复杂度vs Transformer O(n²)，推理5倍加速，无需KV缓存，支持百万级token。Mamba-2支持多头结构和更大状态维度。适用于超长上下文且内存受限的推理场景。 |
| [megatron-core](./career/ai-engineering/megatron-core) | NVIDIA LLM大规模训练框架，2B-462B参数，H100上47% MFU。张量并行/流水线并行/序列并行/上下文并行/专家并行4D组合，用于训练Llama/DeepSeek/Nemotron等。 |
| [miles](./career/ai-engineering/miles) | slime的企业级分支，大规模MoE模型（DeepSeek V3/Qwen3-MoE）FP8/INT4量化感知训练。支持推测RL（25%+ rollout加速）、零拷贝权重同步、CUDA IPC。适用于企业级MoE模型的FP8/INT4 RL训练。 |
| [mlflow](./career/ai-engineering/mlflow) | 开源ML生命周期平台（23K+ stars），实验追踪、模型注册中心（版本管理/阶段过渡）、模型部署。框架无关（PyTorch/TensorFlow/sklearn等）。适用于ML实验管理和模型版本控制。 |
| [modal](./career/ai-engineering/modal) | Serverless GPU平台，Python原生定义基础设施（无YAML），按秒计费自动扩缩容到零，亚秒级冷启动。支持T4到H200各类GPU。适用于无需管理基础设施的GPU工作负载。 |
| [model-merging](./career/ai-engineering/model-merging) | 使用mergekit合并多个微调模型，无需重新训练即可组合数学/编程/对话等能力。支持SLERP/TIES/DARE/Task Arithmetic等合并方法，CPU即可运行。适用于快速混合多领域能力和创造新模型变体。 |
| [model-pruning](./career/ai-engineering/model-pruning) | LLM剪枝减少模型大小和加速推理。Wanda（权重×激活重要性）和SparseGPT（二阶方法）实现50%稀疏度零微调压缩，支持N:M结构化稀疏（NVIDIA稀疏张量核加速2倍）。 |
| [moe-training](./career/ai-engineering/moe-training) | 混合专家（MoE）模型训练，5倍计算成本降低（vs同规模稠密模型）。Top-k路由、负载均衡辅助损失、专家并行。Mixtral 8x7B/DeepSeek-V3等SOTA模型均使用MoE架构。 |
| [nanogpt](./career/ai-engineering/nanogpt) | Andrej Karpathy的GPT-2教育实现，约300行代码，CPU上5分钟训练莎士比亚文本，8卡A100上4天复现GPT-2 124M。适用于学习Transformer架构内部机制和实验性原型开发。 |
| [nemo-curator](./career/ai-engineering/nemo-curator) | NVIDIA GPU加速数据治理工具，模糊去重提速16倍（8TB RedPajama v2），30+启发式质量过滤。支持文本/图像/视频/音频多模态，PII脱敏、NSFW检测、语义去重。适用于LLM训练数据的GPU加速清洗准备。 |
| [nemo-evaluator](./career/ai-engineering/nemo-evaluator) | NVIDIA企业级LLM评估平台，100+基准、18+评估框架（MMLU/HumanEval/GSM8K等）。支持本地Docker/Slurm HPC/云端多后端执行，容器化架构保证可复现性。 |
| [nemo-guardrails](./career/ai-engineering/nemo-guardrails) | NVIDIA运行时LLM安全框架，越狱检测、输入/输出验证、事实检查、幻觉检测、PII过滤、毒性检测。使用Colang 2.0 DSL编写可编程护栏，T4 GPU即可运行。适用于生产环境LLM的全面运行时安全保护。 |
| [nnsight](./career/ai-engineering/nnsight) | 神经网络内部访问框架，支持本地小模型和远程70B+模型（通过NDIF）的统一代码。在trace上下文中延迟执行操作，支持激活分析和修补贴片。适用于超大模型上做可解释性实验而无需本地GPU。 |
| [openrlhf](./career/ai-engineering/openrlhf) | Ray+vLLM分布式RLHF框架，比DeepSpeedChat快2倍。支持PPO/GRPO/RLOO/DPO全系列算法，ZeRO-3和混合引擎（训练+推理GPU共享）。适用于多节点大规模RLHF训练（7B-70B+）。 |
| [outlines](./career/ai-engineering/outlines) | dottxt.ai结构化生成库，使用有限状态机（FSM）在token级别约束生成，零开销保证JSON/Pydantic/regex格式。支持vLLM后端批量高效推理。适用于本地模型结构化生成，最大化推理速度。 |
| [peft](./career/ai-engineering/peft) | HuggingFace参数高效微调库，LoRA/QLoRA等25+方法，仅训练<1%参数（6MB适配器vs 14GB全模型），70B模型可单卡24GB QLoRA微调。适用于消费级GPU上微调7B-70B模型。 |
| [phoenix](./career/ai-engineering/phoenix) | Arize开源AI可观测平台，基于OpenTelemetry的LLM链路追踪，内置LLM-as-judge评估器，数据集/实验管理。可自托管（SQLite/PostgreSQL）。适用于需开源自托管避免厂商锁定的LLM可观测。 |
| [pinecone](./career/ai-engineering/pinecone) | 全托管Serverless向量数据库，p95延迟<100ms，自动扩缩容至数十亿向量。支持混合搜索（密集+稀疏）、命名空间隔离、元数据过滤。适用于零运维自动扩缩容的生产RAG部署。 |
| [prompt-guard](./career/ai-engineering/prompt-guard) | Meta 86M参数提示注入/越狱检测器，99%+检测率、<1%误报率。支持批量处理RAG文档、第三方数据过滤、8语言多语言。适用于保护LLM应用免受提示注入和越狱攻击。 |
| [pytorch-fsdp2](./career/ai-engineering/pytorch-fsdp2) | PyTorch原生FSDP2（fully_shard），基于DTensor的参数分片，支持DeviceMesh多维度并行编排。提供bottom-up分片策略、混合精度/CPU offload和分布式检查点（DCP）。适用于PyTorch 2.x原生分布式训练。 |
| [pytorch-lightning](./career/ai-engineering/pytorch-lightning) | 高级PyTorch训练框架，Trainer类自动处理分布式训练（DDP/FSDP/DeepSpeed）、混合精度、回调系统、检查点。从单卡到多节点仅需修改devices参数。适用于减少样板代码和快速获得最佳实践。 |
| [pyvene](./career/ai-engineering/pyvene) | 斯坦福NLP因果干预框架，声明式dict配置干预实验。支持因果追踪（ROME风格定位）、激活修补贴片、交换干预训练（IIT）。实验可通过HuggingFace分享复现。适用于因果假设检验和模型组件重要性分析。 |
| [qdrant](./career/ai-engineering/qdrant) | Rust编写高性能向量搜索引擎，混合搜索（密集+稀疏向量）、丰富元数据过滤、HNSW索引、水平分片/复制。适用于生产环境RAG系统和低延迟混合搜索。 |
| [ray-data](./career/ai-engineering/ray-data) | 可扩展ML数据处理库，流式处理超内存数据集，GPU加速转换。读写Parquet/CSV/JSON/图像，集成Ray Train/PyTorch/TensorFlow。适用于分布式批量推理和大规模数据预处理。 |
| [ray-train](./career/ai-engineering/ray-train) | 分布式训练编排框架，单卡到千节点只需修改num_workers。内置超参调优（Ray Tune）、容错、弹性扩缩容。支持PyTorch/TensorFlow/HuggingFace。适用于需要分布式训练编排和超参搜索的统一框架。 |
| [rwkv](./career/ai-engineering/rwkv) | RNN+Transformer混合架构（Linux Foundation项目），训练可并行如GPT，推理如RNN顺序执行O(1)每token，无KV缓存，理论无限上下文。RWKV-7于2025年3月发布。适用于无限上下文且恒定内存占用的推理部署。 |
| [saelens](./career/ai-engineering/saelens) | 稀疏自编码器（SAE）训练和分析库，将神经网络多语义激活分解为可解释特征。基于Anthropic单语义性研究，70%特征被人类评估认为可解释。适用于发现模型内部可解释特征和叠加研究。 |
| [segment-anything](./career/ai-engineering/segment-anything) | Meta零样本图像分割基础模型，11M图像/1.1B掩码训练。支持点/框/掩码灵活提示，自动生成全图对象掩码。ViT-B/L/H三档尺寸。适用于任意图像的零样本对象分割。 |
| [sentence-transformers](./career/ai-engineering/sentence-transformers) | 最流行句子/文本/图像嵌入框架（15.7K+ stars），5000+预训练模型。通用模型（all-MiniLM-L6-v2）、100+语言多语言模型、法律/科学/代码领域专用模型。适用于RAG嵌入生成、语义搜索、文本聚类。 |
| [sentencepiece](./career/ai-engineering/sentencepiece) | Google语言无关分词器，将原始Unicode文本直接作为输入无需预分词，特别适合CJK语言。支持BPE和Unigram算法，生成确定性可复现词表。T5/ALBERT/XLNet/mBART均使用。适用于多语言模型和确定性可复现分词器。 |
| [sglang](./career/ai-engineering/sglang) | 高性能LLM推理框架，RadixAttention自动前缀缓存（agent工作负载5倍提速），结构化生成（JSON/regex）提速3倍。支持约束解码和多GPU张量并行，被xAI/AMD/NVIDIA/LinkedIn大规模使用。适用于需结构化输出和前缀共享的高吞吐推理。 |
| [simpo](./career/ai-engineering/simpo) | 简单偏好优化（无需参考模型），AlpacaEval 2.0上比DPO高6.4分。仅需偏好数据对（chosen/rejected），训练更简单高效。适用于比DPO更简单/更好性能的偏好对齐。 |
| [skypilot](./career/ai-engineering/skypilot) | 多云端ML工作负载编排，20+云提供商自动选择最优（最便宜）区域，Spot实例3-6倍成本节省并自动恢复。统一YAML任务定义。适用于跨云端运行训练/批处理，避免厂商锁定。 |
| [slime](./career/ai-engineering/slime) | 清华THUDM团队LLM后训练框架（驱动GLM-4.5/4.6/4.7），连接Megatron-LM训练和SGLang推理。支持自定义数据生成、GRPO训练、异步训练模式。适用于Megatron生态中的RL训练。 |
| [speculative-decoding](./career/ai-engineering/speculative-decoding) | 推测解码：小模型（draft model）生成候选token，大模型并行验证，加速推理1.5-3.6倍。Medusa方法多头预测未来token，Lookahead Decoding用Jacobi迭代。适用于保证无损质量的LLM推理加速。 |
| [stable-diffusion](./career/ai-engineering/stable-diffusion) | Stability AI文本到图像生成模型，通过Diffusers库支持SD1.5/SDXL/SD3.0/Flux。支持图生图、修复（inpainting）、ControlNet空间条件控制、LoRA风格适配。适用于文本到图像生成和图像编辑。 |
| [tensorboard](./career/ai-engineering/tensorboard) | Google ML可视化工具包，训练指标实时曲线、模型图可视化、嵌入投影（t-SNE/PCA）、性能分析。PyTorch/TensorFlow双支持。适用于训练过程的基本可视化和调优。 |
| [tensorrt-llm](./career/ai-engineering/tensorrt-llm) | NVIDIA官方LLM推理优化库，H100上24000 tokens/秒（比PyTorch快100倍）。支持FP8/INT4/FP4量化、in-flight batching、多GPU张量/流水线并行、推测解码、LoRA多适配器部署。适用于NVIDIA GPU极致吞吐生产部署。 |
| [torchforge](./career/ai-engineering/torchforge) | Meta的PyTorch原生RL库，分离算法和基础设施。GRPO/DAPO/SAPO约100行实现，集成TorchTitan（训练）+vLLM（推理）+TorchStore（同步）。适用于干净RL抽象和快速算法实验。 |
| [torchtitan](./career/ai-engineering/torchtitan) | Meta PyTorch官方LLM预训练平台，以FSDP2为核心的4D并行（FSDP2+TP+PP+CP），支持Float8训练（H100上30-50%加速）、torch.compile、分布式检查点。适用于8到512+卡Llama 3.1/DeepSeek V3原生预训练。 |
| [transformer-lens](./career/ai-engineering/transformer-lens) | 机械可解释性事实标准库（2.9K+ stars），通过HookPoints暴露所有激活点。支持50+模型（GPT-2/LLaMA/Pythia/Mistral），激活修补贴片、电路分析、直接logit归因。适用于逆向工程Transformer内部算法研究。 |
| [trl-fine-tuning](./career/ai-engineering/trl-fine-tuning) | HuggingFace强化学习库，完整RLHF管线：SFT指令微调→奖励模型训练→PPO强化学习。也支持DPO偏好对齐（无需奖励模型）和GRPO内存高效RL。适用于将模型对齐到人类偏好的完整后训练流程。 |
| [unsloth](./career/ai-engineering/unsloth) | LLM快速微调优化库，2-5倍训练加速、50-80%显存降低。针对Llama/Mistral/Gemma/Qwen系列深度优化LoRA/QLoRA。适用于追求最快微调速度和最小显存。 |
| [verl](./career/ai-engineering/verl) | 字节跳动Seed团队RL训练库（基于EuroSys 2025 HybridFlow框架），支持671B参数级训练（Doubao-1.5-pro）。灵活切换FSDP/Megatron-LM/vLLM/SGLang后端。适用于生产级大规模RL训练和灵活切换基础设施。 |
| [vllm](./career/ai-engineering/vllm) | UC Berkeley高吞吐LLM推理框架，PagedAttention（分块KV缓存管理）+连续批处理（混合prefill/decode请求），吞吐比标准transformers高24倍。支持OpenAI兼容API、GPTQ/AWQ/FP8量化、张量并行。适用于生产环境LLM API部署。 |
| [weights-and-biases](./career/ai-engineering/weights-and-biases) | 协作MLOps平台（200K+用户），实时训练可视化、超参自动调优（Sweeps）、模型注册中心、实验对比。100+集成。适用于需要实时可视化和团队协作的实验追踪。 |
| [whisper](./career/ai-engineering/whisper) | OpenAI通用语音识别模型（72.9K+ stars），支持99种语言转录和英译。Tiny到Turbo六档模型（39M-1550M参数），68万小时音频训练。适用于多语言语音转文字、播客/会议转写。 |

## Marketing 市场营销

| Skill | Description |
|-------|-------------|
| [ab-test-setup](./career/marketing/ab-test-setup) | A/B测试设计与实施：假设框架构建、样本量计算、主指标/次级指标/护栏指标选择、流量分配策略、变体设计。强调测试前预定义假设、避免中途偷看结果等科学实验原则，含ICE评分和统计显著性（95%置信度）指导。 |
| [ad-creative](./career/marketing/ad-creative) | 付费广告创意批量生成与基于数据迭代。覆盖Google Ads/Meta/LinkedIn/TikTok等平台，提供差异化角度设计（痛点/结果/社交证明/好奇心等8类）、优胜模式识别与扩展，以及利用AI图像工具和Remotion代码视频渲染规模化生产广告素材。 |
| [ai-seo](./career/marketing/ai-seo) | AI搜索引擎优化（AEO/GEO/LLMO）：让内容在ChatGPT/Perplexity/Claude/Google AI Overviews等AI系统中获得引用。区别于传统SEO追求排名，AI SEO追求"被引用"。涵盖可见性审计、内容可提取性（40-60词最佳摘要块）、权威信号构建和AI爬虫放行策略。 |
| [analytics-tracking](./career/marketing/analytics-tracking) | GA4/GTM/UTM等分析追踪体系搭建，制定事件追踪计划（Event Tracking Plan），建立Object-Action命名规范。强调"为决策而追踪而非为数据而追踪"，涵盖事件属性设计、数据层模式、归因策略和隐私合规。 |
| [aso-audit](./career/marketing/aso-audit) | App Store和Google Play应用列表审计，6维度评分（标题副标题20%/描述15%/视觉25%/评分评论20%/元数据10%/转化信号10%），按品牌成熟度（主导/成熟/挑战者三级）调整评分。输出加权总分、TOP3快速改进项和逐维度建议。 |
| [churn-prevention](./career/marketing/churn-prevention) | 客户流失预防：覆盖自愿流失（取消流程设计/退出调查/挽留方案匹配）和非自愿流失（支付失败催款策略）。核心洞察：挽留方案必须匹配取消原因——给不用产品的人打折没用，给嫌贵的人看路线图也没用。 |
| [cold-email](./career/marketing/cold-email) | B2B冷邮件和跟进序列撰写，核心理念"像同行而非供应商"写作。4级个性化体系、2-4词小写主题行策略、邮件框架（观察→问题→证明→请求）、跟进设计（3-5封递增间隔、每次新价值），按受众分口吻校准（C-suite极简/中层具体/技术精准）。 |
| [community-marketing](./career/marketing/community-marketing) | 社区驱动增长：Discord/Slack/Circle/Reddit等平台的社区设计、启动和运营。涵盖社区飞轮模型（加入→获取价值→参与→创造内容→吸引新成员）、按目标划分策略库、平台选择指南、健康指标（DAU/MAU比、新成员发帖率、非员工内容占比）。 |
| [competitor-alternatives](./career/marketing/competitor-alternatives) | 4种竞品对比/替代SEO页面：单一替代页、复数替代页、你vs竞品、竞品vs竞品。核心理念"诚实建立信任"——承认竞品优势、明确各自适合场景。替代页转化率可达5-15%，强调模块化内容架构和深度对比。 |
| [competitor-profiling](./career/marketing/competitor-profiling) | 竞品深度画像研究：输入URL列表，通过Firecrawl爬取获取首页/定价/功能/客户页面数据，SEO数据获取域名权重/反向链接/关键词排名/流量估算。所有原始数据持久化到本地支持时间快照对比。强调事实高于观点、结构化可对比。 |
| [content-strategy](./career/marketing/content-strategy) | 内容策略规划：可搜索内容（目标关键词匹配搜索意图）和可分享内容（新颖洞察/原创数据/反常识观点）两类规划。核心框架：内容支柱与话题集群、按买家认知→决策→实施阶段关键词研究、轮辐式（Hub & Spoke）内容架构。 |
| [copy-editing](./career/marketing/copy-editing) | "七遍精修"文案编辑框架：一遍清晰度、二遍语调声音、三遍"那又怎样"（是否回答读者关心的）、四遍证明力、五遍具体性（模糊变具体）、六遍情感高度、七遍简洁性。核心原则：不改变核心信息、多轮聚焦优于一轮散焦。 |
| [copywriting](./career/marketing/copywriting) | 营销文案撰写：覆盖首页/落地页/定价页/功能页等，遵循"清晰优于聪明""利益优于功能""具体优于模糊"。提供页面结构框架（头部标题→社交证明→痛点→方案→如何运作→异议处理→CTA）和CTA文案指南。 |
| [customer-research](./career/marketing/customer-research) | 客户研究两种模式：分析已有资产（访谈/NPS/工单）和主动搜集在线情报（Reddit/G2/Capterra数字饮水孔）。提取框架：待办任务/痛点/触发事件/期望结果/客户原话/竞品。洞察标注置信度（高/中/低），让定位和文案基于真实客户语言。 |
| [directory-submissions](./career/marketing/directory-submissions) | 产品目录提交和外链建设：7层级100+目录提交获取dofollow反向链接提升域名评级。三条铁律：基础先于提交（落地页须已上线）、目标页先于目录、定位随目录变化。含Product Hunt深度攻略（3周准备时间线、上线执行）。 |
| [email-sequence](./career/marketing/email-sequence) | 自动化邮件序列设计：6种类型（欢迎/培育/再激活/上手/计费/报告）。核心理念：一封邮件一个任务、先给价值再请求、相关性优先发送量。包含发送时间策略、主题行公式（问题/How-to/数字/故事引导）和预览文本最佳实践。 |
| [form-cro](./career/marketing/form-cro) | 非注册类表单转化率优化。核心原则：每个字段有成本（3字段基线、4-6字段-10~25%、7+字段-25~50%）。逐字段优化（邮件/姓名/电话/公司）、布局优化（单列>多列）、多步表单设计（渐进式承诺）、错误处理（内联验证+具体错误）。 |
| [free-tool-strategy](./career/marketing/free-tool-strategy) | 免费工具策略（工程即营销）：规划用于线索获取的计算器/生成器/分析器等免费工具。涵盖功能构思验证框架（搜索需求/独特性/线索质量/可行性）、线索捕获策略、MVP范围定义和评分卡评估。前提：线索价值×预期线索数>建造成本+维护成本。 |
| [launch-strategy](./career/marketing/launch-strategy) | 基于ORB框架（自有Owned/租用Rented/借用Borrowed渠道）的产品发布策略。5阶段：内部发布→Alpha→Beta→早期访问→全面发布。自有渠道提供复利效应，租用渠道提供速度，借用渠道提供可信度。所有渠道最终引导用户进入自有生态。 |
| [lead-magnets](./career/marketing/lead-magnets) | 线索磁铁（Lead Magnet）策略：清单/备忘单/模板/电子书/迷你课程/测验/网络研讨会等引流内容规划。核心理念：解决特定问题、匹配买家阶段、高感知价值低时间投入（10-30分钟可消费）、与产品自然衔接。表单字段最小化原则。 |
| [marketing-ideas](./career/marketing/marketing-ideas) | 营销创意库：139个已验证营销创意按16类别组织（内容与SEO/竞品/免费工具/付费广告/社交媒体/邮件/合作等），按发展阶段/预算/时间线三轴筛选。每个推荐含创意名称、适用原因、启动步骤、预期效果和所需资源。 |
| [marketing-psychology](./career/marketing/marketing-psychology) | 营销心理学与心智模型：50+心理原理分两大类——基础思维模型（第一性原理/JTBD/能力圈/奥卡姆剃刀/帕累托法则等）和买家心理模型（基本归因错误/曝光效应/确认偏误/禀赋效应/宜家效应/零价格效应/峰终定律等）。每条含营销应用和伦理建议。 |
| [onboarding-cro](./career/marketing/onboarding-cro) | 用户上手与激活转化优化：帮新用户到达"Aha时刻"。核心原则：时间到价值决定一切、每次会话一个目标、动手做优于看教程。涵盖激活指标定义、上手流程三模式（产品优先/引导设置/价值优先）、上手清单（3-7项）、空状态设计和停滞用户再激活。 |
| [page-cro](./career/marketing/page-cro) | 页面级转化率优化：7维度审计（价值主张清晰度/标题有效性/CTA布局与文案/视觉层级与可扫读性/信任信号与社交证明/异议处理/摩擦点）。输出：快速见效项、高影响优先项、测试假设、文案替代方案。含各页面类型特定框架和实验创意库。 |
| [paid-ads](./career/marketing/paid-ads) | 付费广告投放策略：覆盖Google Ads/Meta/LinkedIn/TikTok等平台。提供平台选择指南、三层账户结构、命名规范、测试期70%稳健+30%实验预算分配、广告文案框架（PAS问题-激化-解决/BAB前后桥接）、视频广告15-30秒结构和按KPI优化杠杆矩阵。 |
| [paywall-upgrade-cro](./career/marketing/paywall-upgrade-cro) | 应用内付费墙与升级转化优化：4类触发场景（功能锁定/用量限制/试用到期/时间触发），付费墙组件设计（"解锁后得到什么"→价值展示→功能对比→定价→社交证明→CTA→逃生通道），升级频率控制和A/B测试指标。核心原则：先体验价值再请求付费。 |
| [popup-cro](./career/marketing/popup-cro) | 弹窗转化优化：5种触发策略（时间/滚动/退出意图/点击/行为触发）、8种弹窗类型（邮件捕获/线索磁铁/折扣/退出挽留/公告/功能推广/反馈调查等）。核心原则：时机决定一切、价值必须显而易见、尊重用户（易关闭/记住偏好/不破坏体验）。 |
| [pricing-strategy](./career/marketing/pricing-strategy) | SaaS定价策略三大轴线（打包/定价指标/价格点）、价值基础定价方法论（客户感知价值上限/次优替代品下限）、价值指标选择（按用户/用量/功能/记录/交易）、Good-Better-Best三层结构设计、定价研究方法（Van Westendorp/MaxDiff）和定价页面最佳实践。 |
| [product-marketing-context](./career/marketing/product-marketing-context) | 作为其他营销技能的基础层，创建并维护`.agents/product-marketing-context.md`文件，捕获产品概况/目标受众/人物画像/痛点/竞品/差异化/异议处理/客户语言/品牌声音/证明点等12维度核心信息。支持从代码库自动起草和从零构建。 |
| [programmatic-seo](./career/marketing/programmatic-seo) | 程序化SEO：通过模板和数据批量创建SEO页面，12种玩法模式（模板页/精选集/转换页/对比页/位置页/人物画像/集成页/术语表等）。核心原则：每页提供独特价值、专有数据最具防御性、子文件夹优于子域名。含关键词研究、模板设计和内链架构。 |
| [referral-program](./career/marketing/referral-program) | 推荐与联盟营销两大模式：客户推荐（现有客户推荐网络）和联盟计划（内容创作者推广赚佣金）。涵盖推荐循环设计、分享机制（产品内最高转化）、激励结构（单边/双边/阶梯式）、欺诈防控和关键指标（被推荐客户LTV高16-25%典型数据）。 |
| [revops](./career/marketing/revops) | 营收运营：营销-销售-客户成功统一营收引擎设计。线索生命周期框架（订阅者→线索→MQL→SQL→商机→客户→传播者）、MQL定义（匹配度+参与度双维度）、线索评分模型（显性+隐性+负面）、路由策略和SLA自动化。核心理念：先定义再自动化，测量每个交接点。 |
| [sales-enablement](./career/marketing/sales-enablement) | 销售赋能材料：销售幻灯片（10-12页故事弧线：问题→代价→方案→演示→证明→ROI）、一页纸/留下材料、6类异议处理文档（价格/时机/竞争/权威/现状/技术）、ROI计算器设计（输入→计算→输出三层）、演示脚本（技术/经济/支持者三类买家定制）。 |
| [schema-markup](./career/marketing/schema-markup) | JSON-LD结构化数据标记：10种常用类型（Organization/WebSite/Article/Product/SoftwareApplication/FAQPage/HowTo/BreadcrumbList/LocalBusiness/Event），每种含必填/推荐属性和完整代码示例。支持@graph方式组合多类型和验证工具链。 |
| [seo-audit](./career/marketing/seo-audit) | SEO全面审计：5层按优先级（可抓取性与索引→技术基础/Core Web Vitals/移动→页面优化→内容质量→权威与链接）。国际SEO专项：hreflang标签正确配置（自引用/双向互指/x-default）、多语言canonical化规则、国际站点地图规范。 |
| [signup-flow-cro](./career/marketing/signup-flow-cro) | 注册流程转化优化：最小化必填字段（每个字段降低转化）、先展示价值再要求承诺、减少感知努力（进度指示/智能默认值/预填充）。逐字段优化指南（邮件单字段/社交登录优先/手机号推迟/公司名从邮箱推断），提交后体验（确认/验证/魔法链接）和信任信号。 |
| [site-architecture](./career/marketing/site-architecture) | 网站信息架构规划：5种网站类型模板（SaaS/博客/电商/文档/小型企业）、页面层级设计（3次点击规则、扁平vs深层取舍）、导航设计（头部4-7项限制/面包屑/页脚）、URL设计原则（人类可读/连字符/反映层级/小写）。含Mermaid图模板。 |
| [social-content](./career/marketing/social-content) | 社交媒体内容创作：内容支柱框架（洞察30%/幕后25%/教育25%/个人15%/推广5%）、钩子公式库（好奇心/故事/价值/反常识四类）、内容再利用系统（长文→帖子→线程→轮播图→短视频原子化拆解）、播客/网络研讨会/Newsletter跨平台分发。 |

## Product Manager 产品经理

| Skill | Description |
|-------|-------------|
| [acquisition-channel-advisor](./career/pm/acquisition-channel-advisor) | 获客渠道评估：从单位经济学（CAC/LTV/回报周期）、客户质量（留存率/NRR）和可扩展性（Magic Number/容量潜力）三维度系统评估，输出scale/test/kill决策建议，指导多渠道预算分配。 |
| [ai-shaped-readiness-advisor](./career/pm/ai-shaped-readiness-advisor) | AI就绪度评估：区分"AI-first"（AI加速现有任务）和"AI-shaped"（围绕AI重设计工作方式），对5项2026年PM核心能力（上下文设计/智能体编排/成果加速/团队-AI协作/战略差异化）进行成熟度评分。 |
| [altitude-horizon-framework](./career/pm/altitude-horizon-framework) | PM到Director转型核心心智模型：Altitude（视野从个体客户到产品组合）+Horizon（时间从冲刺到多年战略）。四大转型区域（思维高度/角色转换/英雄综合征/方向创造），在组织方向模糊时主动为团队创造清晰度。 |
| [business-health-diagnostic](./career/pm/business-health-diagnostic) | SaaS业务健康诊断：从增长与留存/单位经济学/资本效率/战略定位四维度全面诊断，按早期/增长/成熟阶段差异化基准线。识别红灯指标（跑道<6个月/LTV:CAC<1.5:1），适用于董事会汇报和融资准备。 |
| [company-research](./career/pm/company-research) | 公司研究：从高管访谈/财报电话会/产品博客等公开来源提取战略情报，覆盖高管语录/产品策略/转型计划/组织影响力/未来路线图七维度。聚焦产品管理视角而非财务分析。适用于竞争分析和面试准备。 |
| [context-engineering-advisor](./career/pm/context-engineering-advisor) | AI上下文工程诊断：辨别"上下文堆砌"（盲目塞入信息）还是"上下文工程"（为注意力设计结构）。5个诊断问题，双层记忆架构（短期对话+长期持久），研究-计划-重置-实现循环和上下文压实等实践。适用于AI输出质量不稳定或Token消耗高但效果差的场景。 |
| [customer-journey-map](./career/pm/customer-journey-map) | 客户旅程地图：5阶段（认知/考虑/决策/使用/忠诚），记录行为/触点/情感/KPI/业务目标/负责团队。结合客户同理心与业务指标，用于跨职能对齐、痛点识别和系统化客户体验改善。 |
| [customer-journey-mapping-workshop](./career/pm/customer-journey-mapping-workshop) | 客户旅程地图工作坊：自适应提问引导PM创建旅程图，遵循NNGroup框架，涵盖角色/场景目标/4-6阶段/行为-思维-情绪/改进机会五要素。确保发现聚焦真实客户问题而非假设方案。 |
| [director-readiness-advisor](./career/pm/director-readiness-advisor) | Director转型教练：四种场景（准备跃升/面试中/刚入职/重新校准）定制指导。基于Altitude & Horizon框架诊断痛点（思维高度/利益相关者导航/战略叙事/方向创造），输出具体3-5条建议行动而非通用领导力建议。 |
| [discovery-interview-prep](./career/pm/discovery-interview-prep) | 发现访谈准备：四个自适应问题设计定制客户发现访谈计划，根据产品阶段和约束推荐合适方法（JTBD/问题验证/切换访谈/旅程映射），输出完整访谈框架、问题清单和偏差规避指南。 |
| [discovery-process](./career/pm/discovery-process) | 完整发现周期（2-4周6阶段）：问题假设→问题框架画布→问题陈述→原型角色→JTBD→发现访谈→综合分析→验证实验。遵循Teresa Torres和Marty Cagan持续发现方法论，避免"建好了就会有人用"陷阱。 |
| [eol-message](./career/pm/eol-message) | EOL消息撰写：九要素清晰共情沟通（公司背景/客户利益导向理由/当前回顾/客户影响确认/过渡方案/支持/时间线/行动号召）。核心是客户中心非业务中心，提供清晰迁移路径。 |
| [epic-breakdown-advisor](./career/pm/epic-breakdown-advisor) | Epic拆分：基于Richard Lawrence Humanizing Work方法论，流程驱动的9种拆分模式（工作流步骤/CRUD操作/业务规则变体等），每个故事保持垂直切片（端到端价值），含INVEST预校验步骤。 |
| [epic-hypothesis](./career/pm/epic-hypothesis) | Epic假设框架：用"If we... for... then we will..."将Epic表述为可测试假设，通过微小发现实验（原型/礼宾/落地页测试）在正式构建前验证。明确量化验证标准和时限，将开发从承诺转为下注。 |
| [executive-onboarding-playbook](./career/pm/executive-onboarding-playbook) | VP/CPO入职手册：30-60-90天诊断式入职计划。核心"先诊断再行动"——第一个月建立证据体（访谈所有人/记录模式），第二个月验证结论，第三个月基于证据行动。含"顾问思维"和人才评估（未被发掘钻石+放错位置强者）两类。 |
| [feature-investment-advisor](./career/pm/feature-investment-advisor) | 功能投资评估：财务视角分析收入关联（直接变现vs间接留存转化扩展）、成本结构（研发+COGS+OpEx）、ROI和战略价值四维度。适用于评估>1人月特性投资，输出build/don't build建议。 |
| [finance-based-pricing-advisor](./career/pm/finance-based-pricing-advisor) | 财务定价评估：定价变更（涨价/新套餐/按量计费）的财务影响分析——ARPU/ARPA变化、转化率影响、流失风险、扩展机会和CAC回报周期五维度。不涉及定价策略设计，仅评估已有具体方案的财务可行性。 |
| [finance-metrics-quickref](./career/pm/finance-metrics-quickref) | SaaS财务指标快速参考：32+指标四类（收入与增长/单位经济学/资本效率/效率比率），每个含公式/含义/健康基准/红灯线。附带四个快速决策框架（是否构建功能/扩展渠道/调整定价/业务是否健康），适用于董事会准备。 |
| [jobs-to-be-done](./career/pm/jobs-to-be-done) | JTBD分析：系统探索客户功能/社交/情感性工作、痛点和收益。基于Clayton Christensen理论，区分"工作"与"解决方案"，揭示潜在竞争（电子表格/手动流程）。适用于PMF验证、路线图排序和竞品分析。 |
| [lean-ux-canvas](./career/pm/lean-ux-canvas) | 精益UX画布：基于Jeff Gothelf框架，围绕业务问题组织工作的单页8框工具（业务问题/成果/用户/用户成果/方案/假设/最需学习/最小实验）。作为"保险单"将假设转化为实验，适用于新项目启动或现有项目重新定帧。 |
| [opportunity-solution-tree](./career/pm/opportunity-solution-tree) | 机会方案树（OST）：基于Teresa Torres持续发现方法论，连接期望结果→机会（客户问题）→方案→实验四层级。两阶段：生成OST（提取结果/识别机会/映射方案）和选择POC（基于可行性/影响力/市场匹配度）。 |
| [pestel-analysis](./career/pm/pestel-analysis) | PESTEL宏观环境分析：政治/经济/社会/技术/环境/法律六因素对产品的系统影响分析。识别外部机会与威胁，强调数据驱动和产品特异性。适用于进入新市场、年度战略规划和风险评估。 |
| [pol-probe](./career/pm/pol-probe) | PoL探针（生命证明）：定义和记录轻量级可丢弃验证工具，5特征（轻量/可丢弃/范围窄/残酷诚实/聚焦微型），5种原型类型（可行性检查/任务聚焦测试/叙事原型/合成数据模拟/Vibe-Coded探针）。核心理念："用最便宜的原型获取最残酷的真相"。 |
| [pol-probe-advisor](./career/pm/pol-probe-advisor) | PoL探针选择器：根据假设/风险/资源从5种探针类型中推荐最合适验证方法。避免PM按工具舒适度（而非学习目标）选择验证方法的常见错误。输出匹配探针类型及实施指导。 |
| [positioning-statement](./career/pm/positioning-statement) | Geoffrey Moore风格定位声明：价值主张（For... that need... is a... that...）和差异化声明（Unlike... provides...）。强制做出关于目标客户、未满足需求和差异化的困难选择。适用于新产品定义、重大转向和跨职能战略对齐。 |
| [positioning-workshop](./career/pm/positioning-workshop) | 定位工作坊：自适应提问引导PM从目标客户细分、未满足需求（JTBD视角）、产品品类、核心利益到竞争差异化，输出完整的Geoffrey Moore定位声明。基于真实材料和战略选择，适用于新品定位或现有产品重新定位。 |
| [prd-development](./career/pm/prd-development) | PRD开发：编排8阶段2-4天PRD创建全流程——执行摘要→问题陈述→目标用户→战略上下文→方案概述→成功指标→用户故事→范围外说明。串联问题框架、用户研究综合和方案定义技能，输出适合工程移交的完整PRD。 |
| [press-release](./career/pm/press-release) | Amazon"逆向工作"新闻稿方法：在构建前撰写新闻稿定义产品愿景。结构含标题/引言段/问题段/方案段/领导引言/支持细节，以客户视角和结果导向为核心，并非实际发布时的营销素材而是测试产品故事是否引人注目。 |
| [prioritization-advisor](./career/pm/prioritization-advisor) | 优先级框架推荐：四个自适应问题（产品阶段/团队环境/决策需求/数据可用性）推荐合适框架——打分类（RICE/ICE/价值vs投入矩阵）、战略类（Kano/机会评分/MoSCoW）、场景类（延迟成本/影响映射/故事映射），避免"框架摇摆综合征"。 |
| [problem-framing-canvas](./career/pm/problem-framing-canvas) | MITRE问题框架画布：三阶段引导（向内看检视自身假设偏见→向外看理解谁受影响谁被忽视→重新定帧为可行动HMW问题）。适用于发现初期、挑战假设和跨职能对齐，防止确认偏差和解决方案优先思维。 |
| [problem-statement](./career/pm/problem-statement) | 同理心驱动问题陈述："我是...正在尝试...但是...因为...这让我感到..."格式。结合JTBD和同理心映射，适用于发现启动、利益相关者对齐和解决方案前的用户问题沟通。 |
| [product-strategy-session](./career/pm/product-strategy-session) | 完整产品策略制定（2-4周4阶段）：串联定位工作坊→原型角色→JTBD→问题框架→发现访谈→机会方案树→路线图规划。从模糊战略方向到经过验证的具体策略，输出可执行路线图。 |
| [proto-persona](./career/pm/proto-persona) | 原型人物角色：基于假设创建初始角色画像，综合现有研究、市场数据和利益相关者知识。明确标注为需验证的假设（与经验证角色不同），用于早期团队对齐和设计指导，帮助识别研究缺口。 |
| [recommendation-canvas](./career/pm/recommendation-canvas) | AI推荐画布：结构化评估AI产品方案的10维度画布——业务结果/产品结果/问题陈述/方案假设/定位声明/假设与未知/PESTEL风险/价值论证/成功指标/下一步行动。专为AI功能/产品提案设计，适用于向决策者呈报。 |
| [roadmap-planning](./career/pm/roadmap-planning) | 路线图规划（1-2周5阶段）：收集输入→定义举措→优先级排序→发布排序→沟通展示。支持Now/Next/Later和主题式两种路线图格式，将分散功能请求转化为结果驱动的战略沟通工具。 |
| [saas-economics-efficiency-metrics](./career/pm/saas-economics-efficiency-metrics) | SaaS单位经济学与资本效率指标：深入讲解毛利率/CAC/LTV/LTV:CAC/回报周期/贡献利润/烧钱率/跑道/OpEx/净利润。每个含PM意义/公式/基准/常见陷阱和场景化示例，适用于健康单元经济学和现金陷阱诊断。 |
| [saas-revenue-growth-metrics](./career/pm/saas-revenue-growth-metrics) | SaaS收入与增长指标：深入讲解Revenue/ARPU/ARPA/ACV/MRR/ARR/流失率/NRR/扩展收入/Quick Ratio。每个含PM意义/计算公式/基准/分析方法，适用于搭建指标看板和董事会汇报。 |
| [skill-authoring-workflow](./career/pm/skill-authoring-workflow) | Skill创作标准化工作流：从预检（搜索重复/确定类型）→生成草稿（向导或内容优先路径）→精细打磨→严格校验（结构+元数据）→仓库集成（更新README和分类计数），确保产出符合规范。 |
| [storyboard](./career/pm/storyboard) | 6帧故事板：基于经典故事弧（主角介绍→问题出现→"糟糕"时刻→方案出现→"啊哈"时刻→方案后的生活）的视觉叙事工具。建立同理心、具象化抽象产品概念，适用于向利益相关者展示愿景和测试产品情感共鸣。 |
| [tam-sam-som-calculator](./career/pm/tam-sam-som-calculator) | TAM/SAM/SOM市场规模计算：自适应提问引导，结合真实数据源（人口普查/Statista等）构建可辩护的市场规模估算。适用于投资者展示、产品验证和增长目标设定，强调有引用支撑的分析非简单猜测。 |
| [user-story](./career/pm/user-story) | 用户故事：结合Mike Cohn格式（As a... I want to... so that...）和Gherkin验收标准（Given/When/Then）。强调结果导向和对话启动的双重属性，适用于待办列表整理、Sprint规划和需求到开发的翻译。 |
| [user-story-mapping](./career/pm/user-story-mapping) | Jeff Patton风格二维用户故事地图：水平轴（活动-步骤-任务）×垂直轴（按发布划分优先级）。非待办列表而是战略可视化工具，用于发现缺失功能、识别MVP范围和支撑增量发布规划。 |
| [user-story-mapping-workshop](./career/pm/user-story-mapping-workshop) | 故事地图工作坊：自适应提问引导创建故事地图，涵盖系统/用户/工作流/优先级维度。输出含骨干（活动）、用户任务和发布切片的二维地图，将扁平待办列表转化为可视化叙事结构。 |
| [user-story-splitting](./career/pm/user-story-splitting) | 用户故事拆分：基于Richard Lawrence和Peter Green的8种系统拆分模式（工作流步骤/业务规则变体/数据变体/验收标准复杂度/主要工作量/外部依赖/DevOps步骤/微小发现实验）。核心保持垂直切片（每个故事交付用户价值），杜绝横向技术分层拆分。 |
| [vp-cpo-readiness-advisor](./career/pm/vp-cpo-readiness-advisor) | VP/CPO转型教练：四种场景定制指导，核心框架"三P"（产品/实践/人员——人员是最大痛点）、"赋权神话"（约束不会消失只是Rubik魔方维度变化）、VP到CPO的范式转变（从产品语言切换到商业语言），含高管联盟建设和时间视野扩展。 |

## Collaboration 协作平台

| Skill | Description |
|-------|-------------|
| [lark-approval](./general/collaboration/lark-approval.zip) | 飞书审批 API：审批实例、审批任务管理。 |
| [lark-apps](./general/collaboration/lark-apps.zip) | 把本地 HTML 文件或目录部署到飞书妙搭（Miaoda），生成一个公网可访问的应用及其链接（URL）。当用户要创建 HTML 或要把 HTML、静态网站或 Web demo 发布成公网可访问的链接 / 可分享链接、设置应用共享范围，或提到妙搭 / Miaoda 时使用。 |
| [lark-attendance](./general/collaboration/lark-attendance.zip) | 飞书考勤打卡：查询自己的考勤打卡记录。 |
| [lark-base](./general/collaboration/lark-base.zip) | 飞书多维表格操作：搜索 Base、建表、字段管理、记录读写、记录分享链接、视图配置、历史查询，以及角色/表单/仪表盘管理/工作流。涉及字段设计、公式字段、查找引用、跨表计算、行级派生指标、数据分析需求时使用。 |
| [lark-calendar](./general/collaboration/lark-calendar.zip) | 飞书日历：提供日历与日程（会议）的全面管理能力。核心场景包括：查看/搜索日程、创建/更新日程、管理参会人、查询忙闲状态及推荐空闲时段、查询/搜索与预定会议室。 |
| [lark-contact](./general/collaboration/lark-contact.zip) | 飞书通讯录：用于按姓名 / 邮箱把员工解析成 open_id，以及按 open_id 反查员工的姓名 / 部门 / 邮箱 / 联系方式。当用户说出某人姓名而下一步需要发消息 / 加群 / 排日程时使用。 |
| [lark-doc](./general/collaboration/lark-doc.zip) | 飞书云文档：创建、打开、读取、获取、查看、总结、整理、改写、翻译、审阅和编辑飞书文档内容。当用户给出飞书文档 URL/token，或说查看/读取/打开某个文档、提取文档内容、总结文档、生成/创建文档时使用。 |
| [lark-drive](./general/collaboration/lark-drive.zip) | 飞书云空间（云盘/云存储）：管理云空间中的文件和文件夹。上传和下载文件、创建文件夹、复制/移动/删除文件、查看文件元数据、管理文档评论、管理文档权限；也负责把本地 Word/Markdown/Excel/CSV/PPTX 以及 Base 快照导入为飞书在线云文档。 |
| [lark-event](./general/collaboration/lark-event.zip) | 飞书实时事件监听/订阅/消费：通过 `lark-cli event consume <EventKey>` 流式获取事件（IM消息/反应/聊天变更、VC会议结束、妙记生成等）。适用于飞书机器人、实时消息处理、长运行订阅者、流式 webhook/push 处理器。 |
| [lark-im](./general/collaboration/lark-im.zip) | 飞书即时通讯：收发消息和管理群聊。发送和回复消息、搜索聊天记录、管理群聊成员、上传下载图片和文件（支持大文件分片下载）、管理表情回复、发送应用内/短信/电话加急。 |
| [lark-mail](./general/collaboration/lark-mail.zip) | 飞书邮箱：起草、撰写、发送、回复、转发、阅读和搜索邮件；管理草稿、文件夹、标签、联系人、附件和邮件规则。 |
| [lark-markdown](./general/collaboration/lark-markdown.zip) | 飞书 Markdown：查看、创建、上传、编辑和比较 Markdown 文件。当用户需要创建或编辑 Markdown 文件、读取、修改、局部 patch 或比较差异时使用。 |
| [lark-minutes](./general/collaboration/lark-minutes.zip) | 飞书妙记：妙记相关基本功能。查询妙记列表、获取妙记基础信息、下载妙记音视频文件、获取妙记相关 AI 产物（总结、待办、章节）、上传音视频生成妙记、更新妙记标题、替换妙记逐字稿中的说话人。 |
| [lark-okr](./general/collaboration/lark-okr.zip) | 飞书 OKR：管理目标与关键结果。查看和编辑 OKR 周期、目标、关键结果、对齐关系、量化指标和进展记录。 |
| [lark-openapi-explorer](./general/collaboration/lark-openapi-explorer.zip) | 飞书原生 OpenAPI 探索：从官方文档库中挖掘未经 CLI 封装的原生 OpenAPI 接口。当用户的需求无法被现有 lark-* skill 或 lark-cli 已注册命令满足时使用。 |
| [lark-shared](./general/collaboration/lark-shared.zip) | lark-cli 共享规则：首次设置 lark-cli、运行 auth login、切换 user/bot 身份、处理权限拒绝或 scope 错误、需要更新 lark-cli 时使用。 |
| [lark-sheets](./general/collaboration/lark-sheets.zip) | 飞书电子表格：创建和操作电子表格。支持创建表格、创建/复制/删除/更新工作表、读写单元格、追加行数据、查找内容、导出文件。 |
| [lark-skill-maker](./general/collaboration/lark-skill-maker.zip) | 创建 lark-cli 的自定义 Skill。当用户需要把飞书 API 操作封装成可复用的 Skill（包装原子 API 或编排多步流程）时使用。 |
| [lark-slides](./general/collaboration/lark-slides.zip) | 飞书幻灯片：创建和编辑幻灯片，接口通过 XML 协议通信。创建演示文稿、读取幻灯片内容、管理幻灯片页面（创建、删除、读取、局部替换）。 |
| [lark-task](./general/collaboration/lark-task.zip) | 飞书任务：管理任务、清单和任务智能体。创建待办任务、查看和更新任务状态、拆分子任务、组织任务清单、分配协作成员、上传任务附件。 |
| [lark-vc](./general/collaboration/lark-vc.zip) | 飞书视频会议：搜索历史会议、查询会议纪要产物（总结、待办、章节、逐字稿）、查询会议参会人快照。查询已经结束的会议数量或详情时使用。 |
| [lark-vc-agent](./general/collaboration/lark-vc-agent.zip) | 飞书视频会议智能体：让机器人代当前用户加入/离开正在进行的会议，并读取会议期间的实时事件（参会人加入与离开、发言、聊天、屏幕共享等）。适用于参会机器人、会中助手、代为旁听。 |
| [lark-whiteboard](./general/collaboration/lark-whiteboard.zip) | 飞书画板：查询和编辑飞书云文档中的画板。支持导出画板为预览图片、导出原始节点结构、使用 DSL、PlantUML/Mermaid 格式更新画板内容。适用于可视化表达架构、流程、组织关系、时间线、因果、对比等结构化信息。 |
| [lark-wiki](./general/collaboration/lark-wiki.zip) | 飞书知识库：管理知识空间、空间成员和文档节点。创建和查询知识空间、查看和管理空间成员、管理节点层级结构、在知识库中组织文档和快捷方式。 |
| [lark-workflow-meeting-summary](./general/collaboration/lark-workflow-meeting-summary.zip) | 会议纪要整理工作流：汇总指定时间范围内的会议纪要并生成结构化报告。当用户需要整理会议纪要、生成会议周报、回顾一段时间内的会议内容时使用。 |
| [lark-workflow-standup-report](./general/collaboration/lark-workflow-standup-report.zip) | 日程待办摘要：编排 calendar +agenda 和 task +get-my-tasks，生成指定日期的日程与未完成任务摘要。适用于了解今天/明天/本周的安排。 |

## Job Search 求职技能

| Skill | Description |
|-------|-------------|
| [resume-ats-optimizer](./career/job-search/resume-ats-optimizer.zip) | ATS（申请人跟踪系统）优化：检查ATS兼容性、分析关键词匹配度、优化简历格式确保通过系统筛选。75%简历被ATS拒绝，本技能帮助简历到达人工审核阶段。 |
| [resume-bullet-writer](./career/job-search/resume-bullet-writer.zip) | 成果导向bullet写作：将弱描述转化为带metrics的成就陈述。核心公式：动作+结果+量化指标。避免"负责..."等被动表述，改用"提升X%..."等主动成果。 |
| [resume-tailor](./career/job-search/resume-tailor.zip) | 针对JD定制简历：分析职位描述关键词、识别匹配技能、调整简历重点突出相关经验。保持真实性不虚构，但重新组织呈现方式最大化匹配度。 |
| [resume-quantifier](./career/job-search/resume-quantifier.zip) | 简历量化增强：发现可添加metrics的机会、估算未知数字的合理范围。量化简历比非量化简历获面试率高2-3倍，帮助将模糊描述转为具体数字。 |
| [resume-formatter](./career/job-search/resume-formatter.zip) | 简历格式优化：确保ATS友好格式（标准字体/无表格/无图片）、清晰可扫读布局、合理信息密度。适用于格式混乱或设计过度影响ATS通过的简历。 |
| [resume-section-builder](./career/job-search/resume-section-builder.zip) | 简历章节构建：针对不同经验级别（应届/中级/高管）和角色类型创建目标章节。包含教育/经验/技能/项目/证书等章节的最佳实践模板。 |
| [resume-version-manager](./career/job-search/resume-version-manager.zip) | 简历版本管理：维护主简历库、追踪针对不同职位的定制版本、避免版本混乱。支持快速切换目标岗位方向，保持简历资产有序。 |
| [cover-letter-generator](./career/job-search/cover-letter-generator.zip) | Cover Letter生成：从简历+JD创建个性化求职信。避免通用模板，突出匹配点和独特价值，保持专业语调和个人声音。 |
| [interview-prep-generator](./career/job-search/interview-prep-generator.zip) | 面试准备生成：从简历提取STAR故事、预测面试问题、创建每个bullet的talk points。覆盖行为面试和技术面试两类，输出完整面试准备材料。 |
| [salary-negotiation-prep](./career/job-search/salary-negotiation-prep.zip) | 薪资谈判准备：研究市场薪资范围（Glassdoor/Levels.fyi等）、构建谈判策略、创建counter-offer脚本。包含地理差异、竞品offer筹码、签字费谈判等场景。 |
| [job-description-analyzer](./career/job-search/job-description-analyzer.zip) | JD分析匹配：计算简历-JD匹配分数、识别技能差距、标记JD红旗信号、输出申请策略建议。帮助判断是否值得投递和如何补强。 |
| [offer-comparison-analyzer](./career/job-search/offer-comparison-analyzer.zip) | Offer对比分析：多offer横向对比（薪资/福利/成长/文化/稳定性）、总薪酬计算（base+bonus+股票+福利）、决策框架输出。适用于收到多个offer时的理性决策。 |
| [linkedin-profile-optimizer](./career/job-search/linkedin-profile-optimizer.zip) | LinkedIn优化：同步简历与LinkedIn、优化搜索可见性（关键词/技能标签）、提升Profile完整度。LinkedIn是 recruiter首要搜索渠道，优化提升被发现概率。 |
| [tech-resume-optimizer](./career/job-search/tech-resume-optimizer.zip) | 技术岗位简历优化：针对软件工程师/PM/数据科学家等技术角色。包含技术栈展示、项目描述、开源贡献、技术博客等技术简历特有元素。 |
| [executive-resume-writer](./career/job-search/executive-resume-writer.zip) | 高管简历撰写：C-suite/VP级简历，强调战略领导力而非执行细节。包含董事会经验、P&L责任、组织变革、战略成果等高管特有内容。 |
| [career-changer-translator](./career/job-search/career-changer-translator.zip) | 跨行业转换翻译：将原行业技能翻译为目标行业语言、识别可迁移技能、填补新行业关键词。适用于转行求职，帮助recruiter理解跨行业价值。 |
| [academic-cv-builder](./career/job-search/academic-cv-builder.zip) | 学术简历构建：高校/研究机构职位CV格式。包含发表/引用/基金/教学/学术服务等学术特有内容，遵循学术简历规范而非商业简历格式。 |
| [creative-portfolio-resume](./career/job-search/creative-portfolio-resume.zip) | 创意简历设计：平衡视觉设计与ATS兼容性。适用于设计师/创意总监等需要展示视觉能力但又要通过ATS筛选的岗位。 |
| [portfolio-case-study-writer](./career/job-search/portfolio-case-study-writer.zip) | 作品集案例写作：将简历bullet转化为详细案例研究。包含问题/方案/过程/结果/学到的五要素，适用于作品集网站和面试深度讨论。 |
| [reference-list-builder](./career/job-search/reference-list-builder.zip) | 推荐人列表构建：格式化推荐人信息、准备推荐材料包、推荐人沟通模板。包含推荐人选择策略和推荐请求邮件模板。 |