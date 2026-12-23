---
archiveCode: 'CLI-02'
hub: 'tutorials'
title: 'TUN模式和系统代理有什么区别？客户端流量接管层级与分流指南'
seoTitle: 'TUN模式和系统代理有什么区别？客户端流量接管与分流配置对比'
description: '为什么浏览器能打开外网但终端命令行、Git 或游戏连不上？系统对比系统代理与 TUN 虚拟网卡在网络层级、管理员权限、UDP 接管与路由冲突上的差异，帮桌面与移动端用户选对代理模式。'
answerFirst: '系统代理工作在应用层，仅暴露 HTTP/SOCKS 端口，适合浏览器和常规办公软件，几乎不与网游加速器冲突；TUN 模式工作在网络层，通过创建虚拟网卡接管全系统所有 IP 数据包，适合终端命令行（Git/npm/Docker）及忽略系统代理的桌面客户端，但可能与国内 VPN/加速器产生路由冲突。'
category: '客户端'
updatedAt: '2026-12-07'
readingTime: '11 分钟深读'
keywords: ['TUN模式和系统代理区别', '虚拟网卡模式', 'Clash TUN模式', 'v2rayN TUN', '代理不生效']
relatedLinks:
  - title: 'v2rayN安装与订阅导入教程'
    href: '/wiki/v2rayn-setup-guide/'
  - title: 'Clash Verge Rev 客户端档案'
    href: '/clients/clash-verge-rev/'
  - title: 'V2Ray节点连接超时如何排查？'
    href: '/wiki/connection-timeout-troubleshooting/'
faqs:
  - q: '普通用户日常上网一定要开 TUN 模式吗？'
    a: '不需要。如果您主要使用 Chrome、Edge、Safari 等浏览器，开启“系统代理 + 规则模式（Rule）”就已经足够稳定且省心；只有遇到命令行工具、Docker 或特定桌面客户端忽略系统代理时再开启 TUN 模式。'
  - q: '为什么开启 TUN 模式后，原本能连上的国内网游加速器或公司 VPN 断开了？'
    a: '因为 TUN 模式会在操作系统中创建一张高优先级的虚拟网卡并修改默认路由表，这会与同样依赖虚拟网卡接管流量的网游加速器或企业 VPN 发生路由抢占冲突。使用加速器或公司 VPN 时，请先关闭代理客户端的 TUN 开关。'
---

## 一、从现象理解：为什么浏览器能上外网，终端却连不上

几乎所有开发者或进阶用户都遇到过这样的问题：明明 [v2rayN](/clients/v2rayn/) 或 [Clash Verge Rev](/clients/clash-verge-rev/) 已经连接成功，Chrome 浏览器也能流畅打开 Google 和 GitHub，但一打开 Windows 终端或 PowerShell 执行 `git clone`、`npm install` 或 `curl`，却依然提示连接超时。

造成这一现象的根本原因，就在于「系统代理（System Proxy）」与「TUN 模式（虚拟网卡）」**工作在完全不同的网络层级**。

## 二、工作层级与工程特性全面对照

| 对比维度 | 系统代理（System Proxy） | TUN 模式（虚拟网卡模式） |
|---|---|---|
| **OSI 工作层级** | 应用层（通过操作系统暴露本地 HTTP / SOCKS5 代理端口） | 网络层 / IP 层（在系统中虚拟出一张物理网卡驱动） |
| **接管条件** | 依赖应用程序**主动读取**操作系统的代理设置 | **强制接管**所有发出到网络层的 IP 数据包，无论软件是否支持代理设置 |
| **适用软件范围** | Chrome、Edge、Safari、Firefox（可选跟随系统）及多数规范桌面 App | 几乎全部软件：Git/npm/pip/Docker、WSL、UWP 应用、桌面游戏 |
| **UDP 流量转发** | 传统 HTTP 代理仅支持 TCP；部分软件不走 SOCKS5 UDP | 原生完整接管 TCP 与 UDP 数据包（适合语音、游戏或 QUIC） |
| **系统权限要求** | 普通用户权限即可开关 | Windows/macOS 通常需要管理员权限或预先安装后台 Service 服务 |
| **软件冲突风险** | 极低，很少干扰其他网络工具 | 若同时开启国内网游加速器、企业 VPN 或虚拟机网桥，易发生路由冲突 |

## 三、两种模式下的典型实操姿势

### 1. 系统代理模式下如何让终端临时走代理
如果您不想为了偶尔执行一条命令而开启全局 TUN，可以在终端会话中临时注入代理环境变量（端口请对照客户端实际设置，如 Clash 默认 `7897` 或 `7890`，v2rayN 默认 HTTP `10809`）：
```powershell
$env:HTTP_PROXY="http://127.0.0.1:10809"
$env:HTTPS_PROXY="http://127.0.0.1:10809"
```
关闭当前终端窗口后变量自动失效，完全不会影响其他软件。

### 2. 开启 TUN 模式的标准流程
- **Clash Verge Rev：** 进入左侧「设置」→ 找到「服务模式（Service Mode）」并点击安装激活 → 回到设置首页打开「TUN 模式」开关即可，此后无需每次弹出管理员授权窗口。
- **v2rayN：** 若首次点击底部「启用 Tun」提示权限不足，先彻底退出 v2rayN，右键桌面快捷方式选择「以管理员身份运行」后再开启即可。

## 四、分流模式配合原则（Rule vs Global）

无论是系统代理还是 TUN 模式，日常使用均务必保持客户端处于 **「规则模式（Rule / 绕过大陆）」**，切勿长期开启「全局模式（Global）」。在规则模式下，GeoSite 与 GeoIP 规则库会自动放行国内网站和局域网设备（如路由器后台 `192.168.1.1`），既不浪费宝贵的机场流量，也能保障国内服务的访问速度。


## 五、不同操作系统下 TUN 的特殊注意点

- **Windows：** 如果同时安装了 VMware、VirtualBox 或 Docker Desktop，虚拟网卡数量较多，建议在 Clash Verge Rev 中保持默认的自动路由排除（`auto-route` + `strict-route` 按需开启），避免局域网虚拟机网段被错误劫持。
- **macOS：** 部分苹果电脑在开启 TUN 模式后可能影响 AirDrop（隔空投送）或本地局域网打印机发现，确认规则中已包含 `192.168.0.0/16`、`10.0.0.0/8` 与 `172.16.0.0/12` 私有网段直连绕过。
- **移动端（iOS / Android）：** 手机端并不存在桌面意义上的“系统代理开关”，Shadowrocket、v2rayNG、Hiddify 启动后本质上都是通过系统提供的 VPN 接口（类似网络层 TUN 机制）接管流量，因此更需要依赖完善的绕过大陆规则与分应用代理。
