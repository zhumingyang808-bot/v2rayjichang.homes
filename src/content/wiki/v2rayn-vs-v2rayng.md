---
archiveCode: 'CLI-01'
hub: 'tutorials'
title: 'v2rayN和v2rayNG有什么区别？桌面端与Android端内核及分流对比'
seoTitle: 'v2rayN和v2rayNG有什么区别？Windows与Android客户端特性对比'
description: '对比 2dust 维护的 v2rayN（桌面端）与 v2rayNG（Android 端）在适用平台、内核切换、流量接管与多设备订阅协同上的核心差异。'
answerFirst: 'v2rayN 与 v2rayNG 同属 GitHub 开源作者 2dust 维护的兄弟项目，协议支持完全互通。核心区别在于平台与功能侧重：v2rayN 面向 Windows / Linux 桌面系统，支持多内核热切换与系统代理/TUN；v2rayNG 专精 Android 移动端，基于系统 VpnService 接管流量，轻量省电并支持分应用代理。'
category: '客户端'
updatedAt: '2026-12-07'
readingTime: '12 分钟深读'
keywords: ['v2rayN和v2rayNG区别', 'v2rayN', 'v2rayNG', '2dust']
relatedLinks:
  - title: 'v2rayN安装与订阅导入教程'
    href: '/wiki/v2rayn-setup-guide/'
  - title: 'v2rayNG安装与订阅导入教程'
    href: '/wiki/v2rayng-setup-guide/'
  - title: 'v2rayN 客户端档案'
    href: '/clients/v2rayn/'
  - title: 'TUN模式和系统代理有什么区别？'
    href: '/wiki/tun-vs-system-proxy/'
faqs:
  - q: 'v2rayN 和 v2rayNG 的订阅链接可以共用吗？'
    a: '可以。同一家机场提供的 V2Ray Base64 通用订阅链接，在 Windows 的 v2rayN 和手机端的 v2rayNG 中均可直接导入使用。但需注意部分机场会限制同时在线设备数或 IP 数量。'
  - q: '为什么 v2rayN 可以切换多种内核，而 v2rayNG 通常默认 Xray？'
    a: '桌面端存储空间和后台进程管理更自由，v2rayN 可以同时打包 Xray-core、sing-box 与 Mihomo 三个二进制内核供不同订阅格式按需调用；移动端为了控制安装包体积、内存占用和系统 VpnService 稳定性，v2rayNG 主要围绕 Xray-core 与轻量化插件构建。'
---

## 一、v2rayN 与 v2rayNG 的渊源与定位

在 V2Ray 与 Xray 开源客户端生态中，`v2rayN` 与 `v2rayNG` 是知名度最高的两款图形化客户端，均由 GitHub 开发者 **2dust** 主导维护。很多新手在第一次接触机场订阅时，常常分不清这两者究竟是“同一款软件的不同版本”，还是“功能完全不同的两个工具”。

简单来说，它们共享相同的底层协议栈（以 **Xray-core** 为核心），但在**目标操作系统、流量接管机制、内核扩展能力与日常维护方式**上做了针对性设计：

- **v2rayN：** 面向 **Windows 10/11、Linux（Avalonia 跨平台版本）以及部分 macOS 架构** 的桌面级全能控制台。它不仅是一个节点列表管理器，更像是一个集成了多种代理内核的桌面路由中枢。
- **v2rayNG：** 专精 **Android 手机、平板与安卓电视盒子** 的移动端客户端。受限于移动操作系统的沙箱机制与电池续航要求，它的界面极度精简，专注稳定建立系统级 `VpnService` 隧道与分应用代理。

## 二、核心参数与工程特性逐项对照

| 对比项目 | v2rayN（桌面端） | v2rayNG（Android 端） |
|---|---|---|
| **官方开源仓库** | `github.com/2dust/v2rayN` | `github.com/2dust/v2rayNG` |
| **适用平台** | Windows、Linux、macOS | Android 手机 / 平板 / TV |
| **内核架构** | 支持 Xray-core、sing-box、Mihomo 多内核按协议自动或手动切换 | 以 Xray-core 为主力（部分新版本集成插件支持扩展） |
| **流量接管方式** | 支持「系统代理（HTTP/SOCKS）」与「TUN 虚拟网卡」双模式 | 统一通过 Android 系统原生 `VpnService` 接管流量 |
| **订阅格式兼容** | Base64 通用订阅、Clash/Mihomo YAML、sing-box JSON | 以 Base64 通用订阅与单节点分享链接（URI/二维码）为主 |
| **分流与规则控制** | 支持自定义 GeoSite/GeoIP 规则集、局域网绕过、域名/端口精细路由 | 支持预定义绕过大陆规则、自定义规则及「分应用代理」 |
| **延迟测试方式** | 支持批量 TCPing 与真连接延迟测试（Real-Delay），可按延迟自动排序 | 支持真连接测试与批量测试，并可快速清理无效或超时节点 |

## 三、流量接管与分流机制的实际差异

### 1. 桌面端的“系统代理 + TUN”双轨制
在 Windows 电脑上，开启 `v2rayN` 的 **自动配置系统代理** 后，软件会在本地开启 HTTP（默认 `10809`）与 SOCKS5（默认 `10808`）监听端口，并将端口写入 Windows 系统代理设置。浏览器（Chrome、Edge）会自动遵循这一设置，但终端命令行（Git、npm、pip、Docker）或部分桌面游戏客户端会忽略系统代理。此时，您可以在 v2rayN 底部一键启用 **TUN 模式**，由虚拟网卡在网络层接管全部流量。

### 2. 移动端的“VpnService + 分应用代理”
Android 系统没有桌面端那种全局系统代理注册表，所有正规代理客户端都必须向系统申请建立一个虚拟网络接口（`VpnService`），因此手机顶部状态栏会出现一个小钥匙或 `VPN` 图标。为了避免微信、支付宝、手机银行、国内视频或大型网游走代理通道导致延迟升高或消耗订阅流量，**v2rayNG 提供了非常实用的「分应用代理（Per-App Proxy）」功能**：只需在设置中开启绕过模式并勾选国内常用 App，这些应用的数据就会直接走手机本地 Wi-Fi 或 5G 网络，完全不经过代理内核。

## 四、多设备协同使用建议

1. **订阅链接通用性：** 如果您在[30家机场排行榜](/airports/)中选择了一家提供标准 V2Ray 通用订阅的服务商，同一条订阅 URL 可以直接同时填入电脑的 v2rayN 和手机的 v2rayNG，无需额外转换。
2. **注意同时在线设备数：** 绝大多数机场对同一账号的同时在线设备数或出口 IP 数有限制（常见为 3–5 台）。如果您经常在电脑、手机和平板上同时挂机，购买前务必在服务商官网核对对应套餐的设备限制；若服务商采用专用客户端（例如[快狸](/brands/kuaili/)），则应直接通过其官方多端客户端而非第三方通用软件登录。
3. **规则同步维护：** 两端均应定期更新 GeoIP 与 GeoSite 规则文件，否则新出现的国内 CDN 域名可能被误判走代理流量，造成额外消耗。


## 五、常见使用误区与迁移建议

- **误区 1：以为手机端 v2rayNG 的配置文件可以直接导入电脑端 v2rayN。** 两者的订阅 URL 完全通用，但本地导出的软件设置备份 JSON 格式并不通用，更换设备时只需重新导入同一条机场订阅链接即可，无需手动迁移本地配置。
- **误区 2：在安卓手机上同时开启 v2rayNG 和其他 VPN 类应用。** Android 系统的 `VpnService` 同一时间只允许一个应用占用系统级 VPN 通道，开启新的 VPN 会自动挤掉旧的连接。
