# V2Ray机场图鉴｜项目 SEO 配置档案

- **正式域名**：`https://v2rayjichang.homes`
- **中文品牌 / 英文品牌**：V2Ray机场图鉴 / V2Ray Airport Atlas
- **技术栈**：Astro 5 + TypeScript + Markdown + `@astrojs/sitemap` + `@astrojs/rss`
- **静态页面规模**：80 个静态 HTML 页面
  - 首页：1 页（`/`）
  - 一级核心栏目与目录页：9 页（`/airports/`、`/rankings/`、`/v2ray/`、`/clients/`、`/tutorials/`、`/nodes/`、`/troubleshooting/`、`/wiki/`、`/guides/`）
  - 深度专题文章：5 篇（`/guides/[slug]/`）
  - 知识库文章：20 篇（`/wiki/[slug]/`）
  - 机场品牌档案：30 页（`/brands/[slug]/`）
  - 客户端工程档案：6 页（`/clients/[slug]/`）
  - 工具与站内检索：2 页（`/tools/calculator/`、`/search/`）
  - 合规与索引页：7 页（`/about/`、`/methodology/`、`/disclosure/`、`/privacy/`、`/disclaimer/`、`/sitemap/`、`/404.html`）
- **结构化数据**：`Organization`（全站）、`BreadcrumbList`（全部非首页及非 404 页面）、`WebSite` + `SearchAction`（首页）、`ItemList`（`/airports/`、`/rankings/`）、`Product` + `Offer`（30 家品牌页）、`SoftwareApplication`（6 个客户端页）、`Article` + `FAQPage`（专题、知识库与枢纽页）。
- **Sitemap 配置**：`astro.config.mjs` 已配置过滤 `/404` 与 `/search`，输出 `sitemap-index.xml` 与 `sitemap-0.xml`（共 78 个可索引规范 URL）。
