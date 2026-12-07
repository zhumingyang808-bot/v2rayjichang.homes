---
title: '全平台代理客户端工程手册（Windows / macOS / iOS / Android）'
description: '系统梳理 Xray-core、Mihomo 与 sing-box 三大内核阵营，提供 Windows、macOS、iOS 与 Android 客户端的官方下载核查、订阅导入、TUN 模式与 DNS 分流实战步骤。'
category: '一级支柱专题'
tier: 'pillar'
updatedAt: '2026-12-07'
readingTime: '16 分钟深读'
keywords: ['v2rayN 教程', 'Clash Verge Rev 教程', 'Shadowrocket 教程', 'Hiddify', 'sing-box']
relatedLinks:
  - title: 'v2rayN 官方渠道与导入档案'
    href: '/clients/v2rayn/'
  - title: 'Clash Verge Rev 桌面端档案'
    href: '/clients/clash-verge-rev/'
  - title: 'Shadowrocket (iOS) 档案'
    href: '/clients/shadowrocket/'
  - title: 'TUN模式和系统代理有什么区别？'
    href: '/wiki/tun-vs-system-proxy/'
faqs:
  - q: '原版 Clash for Windows 还能用吗？'
    a: '原版 Clash for Windows 及 Clash 内核已于 2023 年底停止维护，不仅无法支持 VLESS + Reality、Hysteria2 等新协议，且存在已知安全漏洞风险。桌面端建议迁移至活跃维护的 Clash Verge Rev（基于 Mihomo 内核）或 v2rayN / Hiddify。'
  - q: '为什么导入订阅后浏览器能上外网，但终端/游戏/桌面客户端无法走代理？'
    a: '因为「系统代理（System Proxy）」仅接管遵循操作系统 HTTP/SOCKS 代理设置的浏览器和应用。命令行工具（Git/curl/npm）或游戏客户端通常忽略系统代理，需要开启客户端的「TUN 模式（虚拟网卡）」才能在网络层全局接管并分流。'
---

## 一、客户端选型总览：先选内核，再选界面

代理客户端本质上是“图形界面（GUI）+ 代理内核（Core）”的组合。理解内核差异，就能彻底明白为什么同一条订阅链接在不同软件里的表现不同：

| 内核阵营 | 核心特点与优势 | 代表客户端 | 适用订阅格式 |
|---|---|---|---|
| **Xray-core** | V2Ray 生态正统延续，VLESS + XTLS-Vision + Reality 支持最直接 | [v2rayN](/clients/v2rayn/) | Base64 通用订阅 |
| **Mihomo (Clash.Meta)** | 规则分流引擎极强，支持策略组自动测速、脚本覆写与完整新协议 | [Clash Verge Rev](/clients/clash-verge-rev/) | Clash / Mihomo YAML |
| **sing-box** | 新一代统一协议栈，内存占用极低，支持 SRS 二进制规则集与多格式转换 | [Hiddify](/clients/hiddify/)、[Karing](/clients/karing/)、[sing-box](/clients/sing-box/) | sing-box JSON（Hiddify/Karing 亦兼容 Clash 与 Base64） |

## 二、Windows 桌面端配置标准流程

Windows 用户最推荐的两个主力方案是 **Clash Verge Rev**（规则分流体验最佳）与 **v2rayN**（原生 Xray 多内核支持）：

1. **安全下载核查：** 访问 GitHub 官方仓库 Releases 页面，核对组织名（`clash-verge-rev` 或 `2dust`），切勿使用百度/必应搜索前排的仿冒下载站。
2. **安装与权限：** Clash Verge Rev 建议安装标准 `.exe` 安装版；若需要使用 TUN 模式，在设置中点击「服务模式（Service Mode）」安装后台服务，即可免去每次以管理员身份运行的麻烦。
3. **导入订阅：** 在机场用户面板复制对应格式的订阅 URL。如果是首次使用且机场只给了通用订阅，可直接用 [Hiddify](/clients/hiddify/) 或在 v2rayN 中直接粘贴，无需手动找第三方网站做“订阅转换”，降低订阅泄露风险。
4. **开启分流：** 确认右上角或顶部处于 `Rule（规则模式）` 而非 `Global（全局模式）`。规则模式下国内域名直连，海外域名自动走代理节点。

## 三、macOS (Intel / Apple Silicon) 配置标准流程

macOS 下同样推荐 **Clash Verge Rev** 或 **Hiddify**，Apple Silicon（M1/M2/M3/M4）用户还可选择从外区 App Store 安装 **Shadowrocket**：

- **芯片架构匹配：** Intel 芯片下载 `x64` 版本，M 系列芯片务必下载 `aarch64` / `arm64` 原生版本，避免通过 Rosetta 转译造成额外电量消耗。
- **首次运行授权：** 从 GitHub 下载的开源软件若未经过苹果公证，首次双击会提示“无法验证开发者”。打开「系统设置 → 隐私与安全性」，在底部点击「仍要打开」即可。
- **系统代理 vs TUN：** 日常浏览网页与开发工具，系统代理配合终端 `export https_proxy=http://127.0.0.1:7897` 即可满足；如需让 Docker、模拟器或全系统工具自动走分流，开启 TUN 模式即可。

## 四、iOS / iPadOS 与 Android 移动端配置指南

### iOS / iPadOS
由于地区商店政策，代理客户端均需使用非中国大陆地区的 Apple ID 登录 **App Store（注意：仅在 App Store 切换账号，切勿在系统设置顶部登录陌生 iCloud，以防锁机）**：
- **付费首选：** [Shadowrocket](/clients/shadowrocket/)（一次性买断，生态成熟，兼容所有机场订阅）。
- **免费替代：** [Karing](/clients/karing/) 或 [sing-box](/clients/sing-box/)（sing-box VT），均基于 sing-box 内核且免费上架。

### Android
Android 端无需切换应用商店，直接从 GitHub Releases 下载官方签名 APK 即可：
- **新手全能：** [Hiddify](/clients/hiddify/) 或 [Karing](/clients/karing/)，自动识别 Clash 与 V2Ray 订阅，记得在设置中将地区设为 China 以开启绕过大陆分流。
- **传统轻量：** v2rayNG（2dust 官方出品），适合只需要 Base64 订阅与简洁节点列表的用户。

## 五、订阅更新、备份与多设备迁移规范

1. **开启自动更新订阅：** 机场节点域名与端口会随网络环境动态调整，建议在客户端设置订阅自动更新周期为 `12–24 小时`。
2. **定期校准系统时间：** VMess、VLESS 与 TLS 握手对本地系统时间极度敏感。如果设备系统时间与标准时间偏差超过 60 秒，即使节点完全正常也会出现批量超时（Timeout）。
3. **不要在公共设备保留订阅链接：** 更换电脑或重装系统前，先清除旧设备上的客户端配置文件，并在机场面板重置订阅 Token（Reset Subscription）以确保原有链接失效。
