# DESIGN-SYSTEM — V2Ray机场图鉴 (Technical Map Archive)

## 1. CSS Design Tokens (`src/styles/tokens.css`)
- `--color-paper`: `#F3F0E8`（主画布背景）
- `--color-paper-elevated`: `#FAF8F3`（档案卡片与表格表面）
- `--color-ink`: `#242522`（主文字、标题、边框锚点）
- `--color-ink-muted`: `#555650`（次级正文与说明）
- `--color-ink-subtle`: `#787770`（辅助标注与时间戳）
- `--color-accent`: `#E65C35`（信号橙：主 CTA、档案高亮、拓扑关键路径）
- `--color-accent-hover`: `#CC4A25`
- `--color-accent-soft`: `#FCEBE5`
- `--color-muted`: `#D8D3C8`（暖灰：网格线、细边框、次级底色）
- `--font-sans`: `'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', system-ui, sans-serif`
- `--font-mono`: `'JetBrains Mono', 'IBM Plex Mono', ui-monospace, monospace`（等宽档案号、价格、流量、延迟与协议参数）

## 2. 站内多模板架构
1. **首页 (`/`)**：12 段式技术地图档案馆结构（首屏搜索 → 7 栏目入口 → Top 6 → 30 家排行 → 套餐比较 → V2Ray 技术关系图 → 客户端导航 → 协议专题 → 线路百科 → 最新教程与故障 → FAQ → 三栏页脚）。
2. **七大栏目专题页**：`/airports/`、`/v2ray/`、`/clients/`、`/tutorials/`、`/nodes/`、`/troubleshooting/`（含独立索引与上下文导览）。
3. **品牌独立档案与评测 (`/brands/[slug]/`)**：严格包含 17 个结构化板块与“本站未实测”边界声明。
4. **知识库文章 (`/wiki/[slug]/`)**：Answer-First 结论框 + 左侧固定目录树 + `72ch` 技术出版物正文 + FAQ + 内链网络。
5. **工具与披露页**：`/tools/calculator/`、`/search/`、`/about/`、`/methodology/`、`/disclosure/`、`/privacy/`、`/disclaimer/`、`/sitemap/`。
