---
archiveCode: 'TECH-07'
hub: 'v2ray'
title: 'Shadowsocks协议是什么？从传统流加密到AEAD与Shadowsocks 2022全解'
seoTitle: 'Shadowsocks协议是什么？AEAD加密、SS2022演进与专线应用解析'
description: '梳理 Shadowsocks (SS) 协议起源、AEAD 认证加密升级与 Shadowsocks 2022 规范，对比 SSR 差异并解释专线机场依然偏爱 SS 的原因。'
answerFirst: 'Shadowsocks（简称 SS）是一款诞生于 2012 年的轻量级加密 SOCKS5 代理协议。早期不安全的流式加密已被全面淘汰，现代生产环境均采用 AEAD 认证加密套件或 Shadowsocks 2022；在中转与 IEPL 专线机场中，SS 凭借极低的协议头开销和超高吞吐效率依然是主力协议之一。'
category: 'V2Ray技术'
updatedAt: '2026-12-07'
readingTime: '11 分钟深读'
keywords: ['Shadowsocks是什么', 'SS协议', 'Shadowsocks 2022', 'AEAD加密', '专线机场协议']
relatedLinks:
  - title: 'Trojan协议是什么？'
    href: '/wiki/what-is-trojan-protocol/'
  - title: 'VMess与VLESS有什么区别？'
    href: '/wiki/vmess-vs-vless/'
  - title: 'IEPL与IPLC有什么区别？'
    href: '/wiki/iepl-vs-iplc/'
  - title: 'V2Ray机场是什么？'
    href: '/wiki/what-is-v2ray-airport/'
faqs:
  - q: '机场订阅里还有很多 Shadowsocks 节点，是不是说明这家机场技术很落后？'
    a: '并非如此。在公网直连环境下确实不建议单独使用裸露的 Shadowsocks；但在“国内 BGP 入口 → IEPL/IPLC 跨境专线 → 海外落地”的商用机场架构中，抗干扰与隐私保护主要由专线隧道本身承担，此时使用轻量级 SS AEAD 或 SS-2022 协议反而能获得极低的转发延迟与更高的并发吞吐。'
  - q: 'Clash Verge Rev 或 v2rayN 支持 Shadowsocks 2022 吗？'
    a: '支持。基于 Mihomo、Xray-core 与 sing-box 的现代客户端均已原生支持 `2022-blake3-aes-128-gcm`、`2022-blake3-aes-256-gcm` 等 SS-2022 加密套件，但停更已久的原版旧客户端无法兼容。'
---

## 一、Shadowsocks 的起源与设计初衷

在 Shadowsocks 出现之前，跨境访问主要依赖 SSH 隧道、PPTP 或 OpenVPN。传统 VPN 协议存在明显的流量特征且握手步骤繁琐，而 Shadowsocks 的设计目标非常纯粹：**用最精简的代码实现一个安全的跨网络 SOCKS5 代理转发器**，将本地请求拆包加密后直接发往海外服务器解密还原。

因为早期客户端图标是一架白色纸飞机，整个中文代理生态中“机场”“起飞”“节点”等术语正是由 Shadowsocks 社区文化延续而来的。

## 二、协议的三代技术演进

| 协议代际 | 代表加密算法 | 安全性与工程现状 |
|---|---|---|
| **第一代：传统流加密** | `rc4-md5`、`aes-256-cfb`、`chacha20` | **已淘汰。** 缺乏数据包完整性校验，易受主动篡改与重放探测攻击，现代客户端已逐步移除 |
| **第二代：AEAD 认证加密** | `aes-128-gcm`、`aes-256-gcm`、`chacha20-ietf-poly1305` | **当前最通用。** 引入认证标签（Tag），确保密文不可被篡改，几乎所有主流客户端开箱兼容 |
| **第三代：Shadowsocks 2022** | `2022-blake3-aes-128-gcm`、`2022-blake3-chacha20-poly1305` | **新一代规范。** 修复了旧版时间戳重放缺陷，优化了多用户密钥管理与头部随机性 |

## 三、为什么专线机场依然偏爱 Shadowsocks

很多学习过 [VLESS + Reality](/wiki/what-is-vless-reality/) 的用户会有疑问：既然 Reality 抗探测能力那么强，为什么很多中高端专线机场的订阅里依然大量提供 Shadowsocks (AEAD) 节点？

这背后的工程权衡非常务实：
1. **CPU 开销极低：** 在国内入口机与海外落地机之间通过 **IEPL / IPLC 内网专线** 传输时，流量不经过公网国际出口，不需要复杂的 TLS 证书伪装来对抗公网主动探测。省去外层 TLS 握手与加解密后，单台服务器能支撑的并发吞吐量大幅提升，延迟也更低。
2. **软路由与全客户端兼容：** 无论是性能较弱的百元级 OpenWrt 软路由、老款电视盒子，还是最新的 [Clash Verge Rev](/clients/clash-verge-rev/)、[v2rayN](/clients/v2rayn/)、[Shadowrocket](/clients/shadowrocket/)，对 SS AEAD 的转发效率都是最高的一档。

## 四、使用 Shadowsocks 节点时的注意事项

- **不要用于公网直连：** 如果您是自己购买海外 VPS 搭建节点，切勿在公网 IP 上直接裸开普通 Shadowsocks 端口，应优先选择 VLESS + Reality 或 Trojan。
- **核对加密方式名称：** 若手动配置或导入旧版分享链接时客户端报错 `unsupported cipher`，先检查是否误用了已被淘汰的 `cfb` 或 `rc4` 算法，并确保客户端已更新至活跃维护版本。


## 五、Shadowsocks 与 ShadowsocksR (SSR) 的关键区别

很多老用户还会问起早期的 **ShadowsocksR (SSR)**。需要明确的是：SSR 是多年前从原版 Shadowsocks 分叉出的第三方项目，作者早已停止维护多年，其自定义的 `obfs` 混淆与协议插件早已被现代检测机制淘汰，且主流活跃客户端（如新版 v2rayN、sing-box、Hiddify）大多已不再推荐或逐步移除对老旧 SSR 协议的支持。

因此，现代选型请认准 **Shadowsocks AEAD** 或 **Shadowsocks 2022**，切勿再寻找早已过时的 SSR 客户端。

## 六、Shadowsocks 使用与排障常见错误

- **错误 1：在公网直连环境下使用无 TLS 的普通 Shadowsocks 端口。** 若非走内网专线或国内中转入口，公网直连裸用 SS 极易在短时间内触发端口阻断。
- **错误 2：混用客户端的加密套件名称。** 手动导入旧版 SS 分享链接时，若遇到 `chacha20-poly1305` 与 `chacha20-ietf-poly1305` 命名差异或 `2022-blake3-` 前缀无法识别，说明客户端内核版本过老，升级到最新版 [Clash Verge Rev](/clients/clash-verge-rev/)、[v2rayN](/clients/v2rayn/) 或 [sing-box](/clients/sing-box/) 即可解决。
- **错误 3：把“节点使用了 SS 协议”等同于“没有加密”。** AEAD 与 SS-2022 均采用经过密码学界严格验证的认证加密算法（AES-GCM / ChaCha20-Poly1305），在传输机密性与防篡改方面完全可靠。
