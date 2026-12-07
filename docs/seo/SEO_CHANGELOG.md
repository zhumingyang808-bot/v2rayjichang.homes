# V2Ray机场图鉴｜SEO 升级变更日志

## 2026-12-07 — 全站标题体系重塑 V1.0 & SEO 大词入口升级 V3.0

1. **标题与元数据体系（80 页全覆盖）**
   - 修改 `src/content.config.ts`、`src/pages/wiki/[slug].astro` 与 `src/pages/guides/[slug].astro`，支持 `seoTitle` 独立于正文 `title`（H1）。
   - 优化全部 20 篇 `src/content/wiki/*.md` 的 `seoTitle`、`title` 与 `description`。
   - 升级 `src/data/brands.ts` 的 `getBrandPageMeta` 与 `src/pages/brands/[slug].astro`，按计费方式、专线定位、流量披露完整性与优惠码差异化生成 30 家品牌页标题、H1 与摘要。
   - 优化首页、7 大专题栏目、6 个客户端档案、计算器、搜索页与合规页标题与描述，并修复 `src/pages/disclosure.astro` 中的旧站名残留。
   - 输出 80 行完整前后对比台账 `TITLE-AUDIT.csv`。

2. **全局结构化数据（JSON-LD）补全**
   - 升级 `src/layouts/BaseLayout.astro`，为全站 80 个页面统一注入 `Organization` JSON-LD，并为全部 78 个非首页、非 404 页面自动生成 `BreadcrumbList` JSON-LD，消除原先 11 个页面零 JSON-LD 与 80 页缺少面包屑结构化数据的问题。

3. **深度专题内容与 FAQ 补强**
   - 扩充 `src/content/guides/pricing-multiplier-guide.md` 与 `src/content/guides/line-iepl-iplc-troubleshooting.md`，补充真实品牌套餐示例、排障速查表、上下文专题内链与结构化 `faqs`（同步启用 `FAQPage` JSON-LD）。
