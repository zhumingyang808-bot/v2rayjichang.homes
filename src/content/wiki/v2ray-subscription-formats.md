---
archiveCode: 'SUB-02'
hub: 'tutorials'
title: 'V2Ray订阅格式有哪些？Base64通用、Clash YAML与sing-box JSON详解'
seoTitle: 'V2Ray订阅格式有哪些？Base64、Clash YAML与sing-box JSON对比'
description: '对比机场常见的 Base64 通用订阅、Clash/Mihomo YAML 配置与 sing-box JSON Profile 三大格式结构、识别方法与跨客户端兼容方案。'
answerFirst: '主流机场订阅主要分为三种格式：1）Base64 编码的通用 URI 节点列表（适合 v2rayN、v2rayNG、Shadowrocket）；2）Clash/Mihomo YAML 配置文件（内置分流规则与策略组，适合 Clash Verge Rev）；3）sing-box JSON 配置文件（适合原生 sing-box 客户端）。格式与客户端不匹配是导入报错的最常见原因。'
category: '订阅与教程'
updatedAt: '2026-12-07'
readingTime: '11 分钟深读'
keywords: ['V2Ray订阅格式', 'Base64订阅', 'Clash YAML', 'sing-box JSON', '订阅转换安全']
relatedLinks:
  - title: 'V2Ray订阅是什么？'
    href: '/wiki/what-is-v2ray-subscription/'
  - title: 'V2Ray订阅更新失败如何排查？'
    href: '/wiki/subscription-update-failed/'
  - title: '全平台客户端工程档案'
    href: '/clients/'
faqs:
  - q: '为什么把机场的“通用订阅”链接直接导入 Clash Verge Rev 会报错？'
    a: '因为“通用订阅”通常返回一段 Base64 编码的纯节点链接列表（里面只有节点参数，没有 Clash 所需的 proxies、proxy-groups 和 rules 结构），而 Clash Verge Rev 原生要求完整的 YAML 配置文件。请在机场面板切换复制“Clash 订阅”，或改用支持多格式自动识别的 Hiddify / Karing。'
  - q: '网上搜到的免费“在线订阅转换”网站可以放心用吗？'
    a: '不建议随意使用来路不明的公共在线订阅转换站。因为您必须把包含个人账号 Token 的完整订阅链接提交给转换服务器，若对方记录了日志，您的节点配额就可能被盗用。'
---

## 一、为什么不能所有客户端共用一种格式

早期代理工具只关心“服务器 IP 和密码”，因此一条简单的文本列表就够用了。但随着现代客户端集成了**自动测速、地区策略组、ChatGPT 专用分流、DNS 防泄漏与广告拦截**等复杂能力，单纯的节点列表已经无法满足需求，于是生态逐渐分化出三种主流订阅格式。

## 二、三大主流订阅格式工程对照表

| 订阅格式 | 底层数据结构 | 是否内置分流规则与策略组 | 典型原生兼容客户端 |
|---|---|---|---|
| **Base64 通用订阅** | 将多行 `vless://`、`vmess://`、`trojan://`、`ss://` URI 进行 Base64 编码 | **否。** 仅传递节点列表，分流由客户端本地自带规则负责 | [v2rayN](/clients/v2rayn/)、v2rayNG、[Shadowrocket](/clients/shadowrocket/) |
| **Clash / Mihomo YAML** | 包含 `proxies`、`proxy-groups`、`rules` 的完整 YAML 文本文件 | **是。** 由机场直接下发分流策略（如香港自动测速、AI 分流组） | [Clash Verge Rev](/clients/clash-verge-rev/)、Mihomo Party、Stash |
| **sing-box JSON** | 符合 sing-box Schema 规范的结构化 JSON Profile | **是。** 原生支持 SRS 二进制规则集与精细化 DNS 路由 | [sing-box](/clients/sing-box/)、[Hiddify](/clients/hiddify/)、[Karing](/clients/karing/) |

## 三、如何识别自己复制的订阅属于哪种格式

如果您在面板里看到的按钮命名不够清晰，可以通过以下两个直观特征判断：
1. **看 URL 参数：** 链接末尾带有 `flag=clash`、`type=clash` 或 `target=clash` 的通常为 Clash YAML；带有 `type=singbox` 的为 sing-box JSON；无特殊参数或带 `type=v2ray` 的大多为 Base64 通用订阅。
2. **本地自测响应头（不泄露给第三方）：** 如果在浏览器打开该链接后看到一行毫无换行、由大小写字母与数字组成的长字符串，那就是 **Base64 编码**；如果看到清晰的 `port:`、`proxies:`、`rules:` 等缩进文本，就是 **Clash YAML**；如果看到以 `{` 开头、包含 `"outbounds"` 的大括号文本，则是 **sing-box JSON**。

## 四、跨格式兼容的三大安全方案

1. **优先在机场面板切换导出：** 绝大多数机场后台都同时提供多种格式的导出按钮，按当前使用的客户端对应复制即可。
2. **使用内置多格式转换引擎的客户端：** [Hiddify](/clients/hiddify/)、[Karing](/clients/karing/) 与新版 [v2rayN](/clients/v2rayn/) 都在软件本地内置了订阅解析转换器，可以直接读取 Base64、Clash YAML 等格式并在本地完成转换，**数据完全不经过任何第三方中转服务器**，既安全又省心。
3. **配合 Clash Verge Rev 的覆写功能：** 如果机场下发的 Clash YAML 规则不符合您的习惯（例如漏掉了某个 AI 域名），可以在本地使用 Clash Verge Rev 的 `Merge / Script` 覆写功能追加规则，而不必手动去修改整个订阅文件。


## 五、不同用户场景下的格式选型对照

1. **Windows / Android 极简用户（v2rayN / v2rayNG）：** 直接复制机场面板提供的 **Base64 通用订阅**。导入后由客户端本地的 `GeoSite` 与 `GeoIP` 规则自动分流，无需折腾复杂的 YAML 策略组语法。
2. **多机场切换与自定义分流用户（Clash Verge Rev）：** 复制 **Clash / Mihomo YAML** 订阅。如果机场下发的默认策略组缺少某个特定 AI 域名或开发工具域名，可在 Clash Verge Rev 的「订阅 → 覆写（Merge/Script）」中追加自定义规则，这样每次更新订阅时个人规则依然自动保留。
3. **跨五端统一界面或老旧格式兼容（Hiddify / Karing）：** 当某家机场只提供 Base64 订阅，而您又想获得规则分流与美观界面时，直接使用内置本地格式转换器的 [Hiddify](/clients/hiddify/) 或 [Karing](/clients/karing/) 是最安全的选择。

## 六、订阅格式使用中的常见错误

- **错误 1：把 Clash 订阅链接当成通用订阅粘贴进 v2rayNG。** 这会导致客户端提示“未发现有效节点”或解析失败。
- **错误 2：手动打开订阅链接后，复制网页文本内容导入却漏掉首尾字符。** 尤其是 Base64 编码字符串，哪怕少复制最后一个 `=` 填充符，整个解码就会报错。建议始终直接复制 URL 地址进行在线拉取，而非手动拷贝编码文本。
- **错误 3：在微信或 QQ 内置浏览器里点击“一键导入”。** 国内社交软件内置浏览器普遍会拦截 `clash://` 或 `shadowrocket://` 自定义协议跳转，请使用系统自带浏览器（Safari / Chrome / Edge）打开机场面板。
