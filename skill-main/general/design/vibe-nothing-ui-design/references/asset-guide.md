# 资产集成指南

## 可直接复制的运行资产

`assets/vibe-nothing-ui/` 是一份可独立解析的设计系统源快照，其中包含：

- `css/tokens.css`：颜色、字体、间距、圆角、动效等 tokens，并通过相对路径加载字体。
- `css/nothing-ui.css`：组件样式，首行导入 `tokens.css`。
- `fonts/open/`：Doto、Geist、Geist Mono、Newsreader Italic 及对应 SIL OFL 许可证。
- `SPEC.md` 与 `DESIGN.md`：规范合同和设计原理，其中的项目相对路径都以本资产目录为根。
- `index.html` 与 `showcase.html`：可直接打开的组件展厅和完整页面组合参考。
- `js/nothing-ui.js`：展厅交互、点阵图标字典和 Glyph Matrix 实现参考。
- `LICENSE`：本设计系统代码的 MIT 许可证与商标边界。

复制时必须保持以下相对结构，否则字体 URL 会失效：

```text
vibe-nothing-ui/
├── SPEC.md
├── DESIGN.md
├── index.html
├── showcase.html
├── css/
│   ├── nothing-ui.css
│   └── tokens.css
├── js/
│   └── nothing-ui.js
├── fonts/
│   └── open/
└── LICENSE
```

页面引用示例：

```html
<link rel="stylesheet" href="vibe-nothing-ui/css/nothing-ui.css">
```

## 不要默认复制的展厅运行时

`assets/vibe-nothing-ui/js/nothing-ui.js` 是 `assets/vibe-nothing-ui/index.html` 的演示脚本。它包含点阵图标字典、Glyph Matrix 算法和大量组件交互示例，但部分初始化代码依赖展厅里的固定 ID。

自定义页面应采取以下方式之一：

1. 已有 React/Vue/Svelte 项目：用框架状态实现交互，只借鉴运行时中的图标数据或算法。
2. 静态页面：只提取实际需要的事件处理和数据，不要整文件引入。
3. 完整复制组件展厅：只有 DOM 与 `assets/vibe-nothing-ui/index.html` 保持一致时才可直接使用该脚本。

## 框架项目的字体路径

如果构建工具会重写静态资产路径，把字体放入该框架推荐的 public/static 目录，并同步调整 `tokens.css` 中六条 `@font-face src`。只修改路径，不修改字体家族、字重或 `ROND` 轴规则。

## 许可证

复制代码资产时同时保留 `LICENSE`。复制字体时保留 `fonts/open/OFL-*.txt`。不得加入来源不明或专有的 NDot/NType 字体。
