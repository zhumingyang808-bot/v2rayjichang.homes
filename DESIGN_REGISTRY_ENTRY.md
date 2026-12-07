# DESIGN_REGISTRY_ENTRY — v2rayjichang.homes

- **Site ID:** `v2rayjichang-homes`
- **Canonical 域名：** `https://v2rayjichang.homes/`
- **品牌名称：** V2Ray 机场工坊（V2RayJichang.homes）
- **设计版本：** `V1.0.0`
- **记录日期：** 2026-12-07
- **同步状态：** `local_only`（本机中央登记库已更新，未配置跨设备同步目录）

## 1. 视觉概念与指纹（Observed）

- **视觉概念：** 协议蓝图 × 深青工程手册（Protocol Blueprint & Deep-Teal Engineering Manual）
- **品牌情绪：** 工程化、通透、克制、可验证、清晰分流
- **视觉隐喻：** 协议拓扑蓝图 × 现代技术工程手册
- **色彩系统（来源：`src/styles/tokens.css`）：**
  - 主深色背景（Hero/页脚）：`#0B1320`、`#131E30`（约 12%）
  - 页面画布与表面：`#F4F7F9`（冷石板白 ~58%）、`#FFFFFF`（~22%）
  - 主强调色（深青碧）：`#0D9488` / `#06B6D4`（~5%）
  - 次强调色（琥珀金）：`#D97706`（~3%）
  - 正文色系：`#0F172A`、`#475569`、`#64748B`
- **首页构图（来源：`src/pages/index.astro`）：**
  - 双层顶部（微信息条 + 单行分段居中导航）
  - 深色非对称协议 Hero + 交互式「协议与场景匹配器」
  - Top 6 非对称 `2+4` 编辑 Bento 矩阵
  - 三大客户端内核生态三分栏（Xray-core / Mihomo / sing-box）
  - 24 家扩展品牌实时筛选网格
  - 深度专题与右侧词条侧栏
  - FAQ 手风琴 + 深色蓝图页脚
- **构建产物证据：** `dist/` 共构建 55 个静态 HTML 页面（含 30 个品牌档案、6 个客户端档案、5 篇专题、4 篇知识库词条），并通过 `scripts/verify-site.mjs` 全量 SEO、Canonical、内链、Sitemap、RSS 与前六商业排序验收。

## 2. 跨博客相似度审查结果

- **可访问历史站点：** 1 个（`jichangwang-homes`）
- **不可访问同级目录：** 父目录下 8 个同级目录因沙箱权限边界不可读取，已如实记录。
- **与 `jichangwang-homes` 综合相似度评分：** `21 / 100`（< 29，差异明显，无需返工）。
