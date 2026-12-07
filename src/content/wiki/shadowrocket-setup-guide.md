---
archiveCode: 'SUB-05'
hub: 'tutorials'
title: 'Shadowrocket使用教程：iPhone / iPad 小火箭下载、订阅导入与分流配置'
seoTitle: 'Shadowrocket小火箭使用教程：下载、订阅导入与分流配置指南'
description: '详细介绍 iOS 设备安全获取正版 Shadowrocket（小火箭）、导入机场订阅链接、设置规则分流与节点测速的完整步骤，附账号安全提醒。'
answerFirst: 'Shadowrocket（小火箭）导入订阅最稳妥的方式是：使用外区 Apple ID 仅登录 App Store 下载正版应用 → 复制机场通用订阅链接 → 打开 Shadowrocket 点击右上角 `+` 号选择 `Subscribe` 粘贴 URL 保存 → 将首页「全局路由」设为 `配置` 后打开顶部连接开关。'
category: '订阅与教程'
updatedAt: '2026-12-07'
readingTime: '14 分钟深读'
keywords: ['Shadowrocket教程', '小火箭导入订阅', 'iPhone V2Ray教程', 'Shadowrocket配置模式']
relatedLinks:
  - title: 'Shadowrocket 客户端档案'
    href: '/clients/shadowrocket/'
  - title: 'V2Ray订阅格式有哪些？'
    href: '/wiki/v2ray-subscription-formats/'
  - title: 'V2Ray订阅更新失败如何排查？'
    href: '/wiki/subscription-update-failed/'
  - title: '30家机场排行榜'
    href: '/airports/'
faqs:
  - q: '为什么国区 App Store 搜不到 Shadowrocket？'
    a: '该应用目前仅在中国大陆以外地区的 App Store（如美区、港区、日区等）上架。切记只需在 App Store 右上角头像处切换外区账号下载，绝对不要在手机「系统设置」顶部登录陌生共享 iCloud 账号。'
  - q: '全局路由选“代理”还是“配置”？'
    a: '日常务必选择「配置（Config）」。在此模式下，Shadowrocket 会根据规则文件自动判断：国内网站直连，海外网站走代理。只有排查特定冷门网站是否被规则漏掉时才临时切到「代理（Proxy）」。'
  - q: '没有外区支付方式买不了 Shadowrocket 怎么办？'
    a: 'iOS 端目前也有基于 sing-box 内核的免费开源客户端上架外区 App Store（例如 Karing 与 sing-box VT），只需一个免费外区 Apple ID 即可直接下载使用，同样支持主流机场订阅。'
---

## 一、获取正版 Shadowrocket 与账号安全红线

**Shadowrocket**（俗称“小火箭”）是 iOS / iPadOS 上生态最成熟的付费代理客户端（一次性买断，无后续按年订阅费），开发商为 `Shadow Launch Technology Limited`。

在下载前请务必守住一条安全红线：
- **只登录 App Store，绝不登录 iCloud：** 打开苹果系统的「App Store」应用，点击右上角头像拉到底部退出当前账号，再登录外区 Apple ID 下载。**千万不要在手机「设置」最顶部的 Apple ID（iCloud）处登录他人提供的共享账号**，否则可能触发“查找我的 iPhone”被恶意锁机。
- 如果您不想付费购买，也可以在外区 App Store 免费下载 [Karing](/clients/karing/) 或 [sing-box](/clients/sing-box/) 作为替代方案。

## 二、两种导入机场订阅的完整步骤

### 方法 A：Safari 一键导入（最快捷）
1. 在 iPhone 自带的 **Safari 浏览器** 中登录您购买的机场后台面板（勿用微信内置浏览器，微信会拦截协议跳转）。
2. 找到「一键导入 Shadowrocket」按钮并点击，系统弹窗提示“在 Shadowrocket 中打开”，点击 **「打开」** 即可自动完成订阅添加与节点拉取。

### 方法 B：手动添加 Subscribe（最通用，推荐掌握）
1. 在机场后台点击 **「复制 V2Ray / 通用订阅链接」**。
2. 打开 Shadowrocket 首页，点击右上角 **`+`** 号。
3. 在「类型（Type）」中点击选择 **`Subscribe`**。
4. 在 **`URL`** 输入框粘贴完整的订阅链接；在「备注」栏填写机场名称；点击右上角 **「完成」** 保存。
5. 返回首页后，向左滑动刚添加的订阅分组或直接下拉页面即可触发自动更新，几秒后节点列表就会显示出来。建议顺手进入底部「设置 → 订阅」，开启「打开时更新」与「自动后台更新」。

## 三、分流配置、测速与开启连接

1. **设置全局路由为「配置（Config）」：** 在 Shadowrocket 首页下方找到「全局路由（Global Routing）」，确认其显示为 **「配置」**。如果您希望进一步优化分流（例如为 ChatGPT 单独指定新加坡/日本节点），可以在底部「配置」Tab 中使用默认配置或机场推荐的远程规则文件。
2. **连通性测试：** 点击首页的 **「连通性测试」**，等待几秒后节点右侧会出现绿色毫秒数字。选择一个延迟较低的节点（左侧出现黄色小圆点选中标记）。
3. **启动代理：** 点击首页最顶部的 **「未连接」开关**，首次开启时系统会弹出“Shadowrocket 想添加 VPN 配置”，点击允许并验证 Face ID / 锁屏密码即可开始使用。


## 四、iOS 端实际场景优化（分流、后台与节能）

1. **按需切换全局路由：** 在 Shadowrocket 首页，「配置（Config）」模式是日常主力，国内微信、支付宝、抖音、高德地图全部自动直连，不消耗流量也不影响打开速度。仅当遇到个别冷门海外网站被默认规则漏掉时，可点击「全局路由 → 代理」临时验证，或将该域名手动添加到「规则 → 添加规则」中。
2. **使用远程规则增强分流：** 如果机场没有下发专门的 Shadowrocket 规则配置，可以在「配置」Tab 中添加社区公认的开源规则集（如区分广告拦截、AI 服务走新加坡/美国、日常网页走香港），实现一次配置长期复用。
3. **关闭不必要的“按需连接”冲突：** 当您在机场之间切换测试不同订阅时，若发现刚断开开关又自动重连，检查「设置 → 按需连接（On Demand）」是否被误开启。

## 五、Shadowrocket 配置常见错误

- **错误 1：在外区 App Store 搜到了同名的山寨收费订阅制软件。** 购买前务必核对开发者名称为 **`Shadow Launch Technology Limited`**，且为一次性买断制，切勿误订按周/按月扣费的仿冒 App。
- **错误 2：点击“连通性测试”全部显示 Timeout，但其实节点可用。** 检查「设置 → 测试方法」是否被改成了某些受限测试网址，默认建议保持 `CONNECT` 或标准 `http://cp.cloudflare.com/generate_204` 测试地址；同时核对 iPhone 系统时间是否为自动校准。
- **错误 3：从微信里直接点击机场的“一键导入”链接没反应。** 请将机场官网地址复制到 iPhone 原生 **Safari 浏览器** 中打开，再点击一键导入。
