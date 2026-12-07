# DESIGN_SYSTEM — v2rayjichang.homes

## 1. Color Tokens（冷调石板与深青工程体系）

| Token | Hex | 用途 | 占比 |
|---|---|---|---|
| `--bg-canvas` | `#F4F7F9` | 页面主体冷石板白背景 | ~58% |
| `--bg-surface` | `#FFFFFF` | 卡片、表格、正文阅读容器 | ~22% |
| `--bg-hero` | `#0B1320` | Hero 区域、页脚与深色工程面板 | ~12% |
| `--bg-hero-elevated` | `#131E30` | 深色区内部子面板、匹配器容器 | — |
| `--accent-primary` | `#0D9488` | 主按钮、激活态、协议核心标签（深青碧） | ~5% |
| `--accent-primary-hover` | `#0F766E` | 主按钮悬停态 | — |
| `--accent-cyan` | `#06B6D4` | 深色背景下的高亮文字与拓扑指示点 | — |
| `--accent-amber` | `#D97706` | 优惠码徽章、Top 排名徽标、注意提示 | ~3% |
| `--text-main` | `#0F172A` | 主标题与正文字体 | — |
| `--text-muted` | `#475569` | 次级说明与元信息 | — |
| `--text-subtle` | `#64748B` | 辅助标签与时间戳 | — |
| `--border-subtle` | `#E2E8F0` | 卡片与表格分隔线 | — |

## 2. Typography & Scale

- **Sans：** `'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', system-ui, -apple-system, sans-serif`
- **Mono：** `'JetBrains Mono', 'Fira Code', ui-monospace, SFMono-Regular, monospace`（价格、流量、优惠码、端口与协议参数统一 `font-variant-numeric: tabular-nums`）
- **Prose Width：** `74ch`（文章与专题长文阅读容器）

## 3. Radius, Elevation & Motion

- **Radius：** 卡片 `10px`，按钮与徽章 `6px`，协议标签 `9999px`（胶囊形）或 `4px`（代码参数）
- **Elevation：** 极浅边框 `1px solid var(--border-subtle)` + 悬停微阴影 `0 8px 24px -8px rgba(11, 19, 32, 0.08)`
- **Motion：** `180ms cubic-bezier(0.16, 1, 0.3, 1)`；全局支持 `@media (prefers-reduced-motion: reduce)` 禁用位移与过渡。

## 4. 站内多模板矩阵

1. **首页 (`/`)**：深色非对称协议 Hero + 交互式匹配器 → Top 6 2+4 Bento → 内核生态三分栏 → 30 家品牌实时筛选 → 专题网格 → FAQ
2. **排行榜与目录 (`/rankings/`)**：完整 30 家可筛选/排序目录表 + 商业排序与客观评估披露栏
3. **品牌详情页 (`/brands/[slug]/`)**：顶部深色规格横幅 + 左侧双栏正文与 FAQ + 右侧悬浮套餐/优惠码/直达卡
4. **客户端档案 (`/clients/[slug]/`)**：支持平台徽标 + 内核/协议兼容矩阵 + 分步导入指引 + 安全下载核查清单
5. **一级/二级专题与长尾文章 (`/guides/[slug]/`, `/wiki/[slug]/`)**：左侧固定目录树 + `74ch` 单栏深读正文 + 上下级内链卡片
6. **性价比与倍率计算器 (`/tools/calculator/`)**：交互式单价/倍率/月费折算工作台
