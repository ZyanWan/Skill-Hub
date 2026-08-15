---
name: "company-brand-design-library"
description: "73 company-brand design systems as DESIGN.md files. Invoke when the user names a specific brand to mimic (e.g. 'make it look like Stripe', 'Apple-style') or asks which brand style fits their project."
---

# Company Brand Design Library

A portable library of 73 design systems, one per well-known brand. Each system is a single self-contained `DESIGN.md` file in the [Google Stitch DESIGN.md format](https://stitch.withgoogle.com/docs/design-md/overview/): plain markdown, no tooling required. Any AI coding agent can read one and generate UI that stays visually consistent with the brand.

## When to use this skill

- The user asks to build a page, component, or app **in the style of a specific brand** — e.g. "make it look like Stripe", "build a landing page in Apple style", "redesign this dashboard like Linear".
- The user wants to restyle an existing UI to match a brand's design language.
- The user asks **which brand style would fit their project** — use the Brand Index below to recommend the closest match.

## How to use

1. **Identify the brand.** If the user names one, use it directly. Otherwise, consult the Brand Index and pick the closest match to the project's domain and aesthetic.
2. **Read the design system.** Open `design-md/<brand>/DESIGN.md` (folder names are normalized, e.g. `linear.app` for Linear, `mistral.ai` for Mistral AI, `x.ai` for xAI).
3. **Extract the tokens.** The YAML frontmatter defines `colors`, `typography`, `rounded`, `spacing`, and `components`, using reference syntax like `{colors.primary}` or `{typography.display-xl}`. Resolve every token reference to its concrete value before generating UI.
4. **Apply the body rules.** Each file contains these sections:
   - **Overview** — mood, density, and design philosophy.
   - **Colors** — semantic roles, exact hex values, and where each color may / may not be used.
   - **Typography** — font families, full hierarchy (size / weight / line-height / letter-spacing), and OpenType features (`ss01`, `tnum`).
   - **Layout** — spacing scale, grid & container widths, whitespace philosophy.
   - **Elevation & Depth** — shadow system and surface hierarchy.
   - **Shapes** — border-radius scale and geometry rules.
   - **Components** — buttons, cards, inputs, navigation, pills, and signature components with states.
   - **Do's and Don'ts** — design guardrails and anti-patterns.
   - **Responsive Behavior** — breakpoints, touch targets, collapsing strategy.
   - **Iteration Guide** — how to refine the generated UI toward the target look.
5. **Generate.** Use the exact hex values, font stacks, sizes, radii, and paddings from the file. Follow the Do's and Don'ts strictly. When a page has multiple surfaces (e.g. marketing + dashboard), honor the polarity each file defines.

## Library layout

```
company-brand-design-library/
├── SKILL.md
└── design-md/
    └── <brand>/
        └── DESIGN.md
```

## Brand Index

### AI & LLM Platforms
- **Claude** — Anthropic's AI assistant. Warm terracotta accent, clean editorial layout
- **Cohere** — Enterprise AI platform. Vibrant gradients, data-rich dashboard aesthetic
- **ElevenLabs** — AI voice platform. Dark cinematic UI, audio-waveform aesthetics
- **Minimax** — AI model provider. Bold dark interface with neon accents
- **Mistral AI** — Open-weight LLM provider. French-engineered minimalism, purple-toned
- **Ollama** — Run LLMs locally. Terminal-first, monochrome simplicity
- **OpenCode AI** — AI coding platform. Developer-centric dark theme
- **Replicate** — Run ML models via API. Clean white canvas, code-forward
- **Runway** — AI creative-tools platform. Cinematic film-festival aesthetic, dark heroes, paper-white reading bands
- **Together AI** — Open-source AI infrastructure. Technical, blueprint-style design
- **xAI** — AI lab. Stark monochrome, futuristic minimalism

### Developer Tools & IDEs
- **Cursor** — AI-first code editor. Sleek dark interface, gradient accents
- **Expo** — React Native platform. Dark theme, tight letter-spacing, code-centric
- **Lovable** — AI full-stack builder. Playful gradients, friendly dev aesthetic
- **Raycast** — Productivity launcher. Sleek dark chrome, vibrant gradient accents
- **Superhuman** — Fast email client. Premium dark UI, keyboard-first, purple glow
- **Vercel** — Frontend deployment platform. Black and white precision, Geist font
- **Warp** — Modern terminal. Dark IDE-like interface, block-based command UI

### Backend, Database & DevOps
- **ClickHouse** — Fast analytics database. Yellow-accented, technical documentation style
- **Composio** — Tool integration platform. Modern dark with colorful integration icons
- **HashiCorp** — Infrastructure automation. Enterprise-clean, black and white
- **MongoDB** — Document database. Green leaf branding, developer documentation focus
- **PostHog** — Product analytics. Playful hedgehog branding, developer-friendly dark UI
- **Sanity** — Headless content platform. Dark-first editorial marketing surface, IBM Plex Mono eyebrows, single coral-red CTA accent
- **Sentry** — Error monitoring. Dark dashboard, data-dense, pink-purple accent
- **Supabase** — Open-source Firebase alternative. Dark emerald theme, code-first

### Productivity & SaaS
- **Cal.com** — Open-source scheduling. Clean neutral UI, developer-oriented simplicity
- **Intercom** — Customer messaging. Friendly blue palette, conversational UI patterns
- **Linear** — Project management for engineers. Ultra-minimal, precise, purple accent
- **Mintlify** — Documentation platform. Clean, green-accented, reading-optimized
- **Notion** — All-in-one workspace. Warm minimalism, serif headings, soft surfaces
- **Resend** — Email API for developers. Minimal dark theme, monospace accents
- **Slack** — Workplace messaging. Deep aubergine primary, cream-lavender hero gradients, pill CTAs
- **Zapier** — Automation platform. Warm orange, friendly illustration-driven

### Design & Creative Tools
- **Airtable** — Spreadsheet-database hybrid. Colorful, friendly, structured data aesthetic
- **Clay** — Creative agency. Organic shapes, soft gradients, art-directed layout
- **Figma** — Collaborative design tool. Vibrant multi-color, playful yet professional
- **Framer** — Website builder. Bold black and blue, motion-first, design-forward
- **Miro** — Visual collaboration. Bright yellow accent, infinite canvas aesthetic
- **Webflow** — Visual web builder. Blue-accented, polished marketing site aesthetic

### Fintech & Crypto
- **Binance** — Crypto exchange. Bold Binance Yellow on monochrome, trading-floor urgency
- **Coinbase** — Crypto exchange. Clean blue identity, trust-focused, institutional feel
- **Kraken** — Crypto trading platform. Purple-accented dark UI, data-dense dashboards
- **Mastercard** — Global payments network. Warm cream canvas, orbital pill shapes, editorial warmth
- **Revolut** — Digital banking. Sleek dark interface, gradient cards, fintech precision
- **Stripe** — Payment infrastructure. Signature purple gradients, weight-300 elegance
- **Wise** — International money transfer. Bright green accent, friendly and clear

### E-commerce & Retail
- **Airbnb** — Travel marketplace. Warm coral accent, photography-driven, rounded UI
- **Meta** — Tech retail store. Photography-first, binary light/dark surfaces, Meta Blue CTAs
- **Nike** — Athletic retail. Monochrome UI, massive uppercase Futura, full-bleed photography
- **Shopify** — E-commerce platform. Dark-first cinematic, neon green accent, ultra-light display type
- **Starbucks** — Coffee retail flagship. Four-tier earth-green system, warm cream canvas, proprietary sans

### Media & Consumer Tech
- **Apple** — Consumer electronics. Premium white space, SF Pro, cinematic imagery
- **HP** — PC and printer maker. Pure white canvas, HP Electric Blue signal CTA, geometric sans
- **IBM** — Enterprise technology. Carbon design system, structured blue palette
- **NVIDIA** — GPU computing. Green-black energy, technical power aesthetic
- **Pinterest** — Visual discovery platform. Red accent, masonry grid, image-first
- **PlayStation** — Gaming console retail. Three-surface channel layout, cyan hover-scale interaction
- **SpaceX** — Space technology. Stark black and white, full-bleed imagery, futuristic
- **Spotify** — Music streaming. Vibrant green on dark, bold type, album-art-driven
- **The Verge** — Tech editorial media. Acid-mint and ultraviolet accents, distinctive display type
- **Uber** — Mobility platform. Bold black and white, tight type, urban energy
- **Vodafone** — Global telecom brand. Monumental uppercase display, red chapter bands
- **WIRED** — Tech magazine. Paper-white broadsheet density, custom serif, ink-blue links

### Automotive
- **BMW** — Luxury automotive. Dark premium surfaces, precise German engineering aesthetic
- **BMW M** — Performance automotive. Motorsport-inspired contrast, M color accents, precision-driven layout
- **Bugatti** — Luxury hypercar. Cinema-black canvas, monochrome austerity, monumental display type
- **Ferrari** — Luxury automotive. Chiaroscuro black-white editorial, red with extreme sparseness
- **Lamborghini** — Luxury automotive. True black cathedral, gold accent, proprietary Neo-Grotesk
- **Renault** — French automotive. Vivid aurora gradients, proprietary typeface, zero-radius buttons
- **Tesla** — Electric vehicles. Radical subtraction, cinematic full-viewport photography, Universal Sans

### Retro Web (1990s–2000s nostalgia)
- **Dell (1996)** — Catalog-era enterprise web. Literal black page frame, flat color-block ribbon cards, chunky Helvetica-Black titles over Times Roman body, hand-cut GIF stickers
- **Nintendo.com (2001)** — Y2K console chrome web. Brushed beveled metal panels, halftone-dotted carbon nav, outlined Arial-Black box-art wordmarks over circuit-board heroes

## Notes

- **Fonts.** Many files reference proprietary fonts (e.g. Sohne, SF Pro, Geist). When the exact font is unavailable, use the fallback stack listed in each file's `fontFamily` values instead of inventing one.
- **Independence.** Every `DESIGN.md` is fully self-contained. You can also copy a single file into a project root and have the agent read it directly, without this skill's help.
- **Attribution.** The design tokens are publicly visible values from real websites; treat them as reference material for styling, not as owned assets.
