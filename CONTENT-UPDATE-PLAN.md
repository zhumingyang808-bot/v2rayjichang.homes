# CONTENT-UPDATE-PLAN — V2Ray机场图鉴 (v2rayjichang.homes)

## 1. 长期内容维护基线（2026-12-07）
- **品牌价格与优惠码复核基线：** 2026-12-07（依据 `00机场品牌信息31.txt`）
- **客户端版本与官方仓库核查基线：** 2026-12-07（`2dust/v2rayN`、`2dust/v2rayNG`、`clash-verge-rev`、`Shadowrocket`、`hiddify`、`SagerNet/sing-box`、`KaringX/karing`）
- **协议与技术文档核查基线：** 2026-12-07（Xray-core、V2Fly、sing-box、Mihomo 官方文档）

## 2. 月度内容检查清单（Monthly Checklist）
1. **第 1 周（品牌与价格复核）：** 抽查前 6 名（快狸、极连云、光年梯、大佬云、光速云、暮光加速）及 24 家扩展品牌官网，核对入门套餐价格、流量配额、优惠码有效性及不限时条款变化；同步更新 `src/data/brands.ts` 与 `CONTENT-SOURCE-REGISTER.csv`。
2. **第 2 周（客户端安全与版本核查）：** 访问 GitHub Releases 与 App Store 官方页，核对 v2rayN、v2rayNG、Clash Verge Rev、Shadowrocket、Hiddify、sing-box、Karing 的最新维护状态与导入菜单变化；更新 `src/data/clients.ts` 与对应教程。
3. **第 3 周（知识库与 FAQ 迭代）：** 检查 20 篇核心文章的协议描述、排障步骤与内链有效性，根据新出现的协议特性（如 Xray/sing-box 新参数）补充或修订正文。
4. **第 4 周（SEO 与内耗审计）：** 运行 `node scripts/verify-site.mjs` 与 `CONTENT-AUDIT.csv` 复核，确保无死链、无重复 Title/Description、无关键词内耗。

## 3. 下一轮优化主题池（待排期）
- Mihomo Party 与 FlClash 独立客户端安装与覆写教程
- OpenWrt 软路由（OpenClash / Nikki / HomeProxy）配置与分流指南
- 独立测速数据采集规范落地（待实测环境与多地区样本就绪后补充）
