export interface ClientProfile {
  slug: string;
  name: string;
  aliases: string[];
  category: '通用桌面客户端' | '移动端客户端' | '全平台客户端';
  platforms: string[];
  architectures: string[];
  core: string;
  protocols: string[];
  subscriptionFormats: string[];
  officialRepoUrl: string;
  officialDocsUrl: string;
  officialDownloadUrl: string;
  maintenanceStatus: string;
  compatibilityStatus: string;
  checkedAt: string;
  summary: string;
  features: string[];
  installSteps: string[];
  importSteps: string[];
  cautions: string[];
}

export const CLIENTS: ClientProfile[] = [
  {
    slug: 'v2rayn',
    name: 'v2rayN',
    aliases: ['v2rayN Windows', 'v2rayN Core GUI'],
    category: '通用桌面客户端',
    platforms: ['Windows 10/11', 'Linux (Avalonia)', 'macOS (部分架构)'],
    architectures: ['x64', 'ARM64'],
    core: 'Xray-core / sing-box / Mihomo（多内核切换）',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC', 'Reality'],
    subscriptionFormats: ['Base64 V2Ray 订阅', 'Clash/Mihomo YAML（经内核适配）', 'sing-box JSON'],
    officialRepoUrl: 'https://github.com/2dust/v2rayN',
    officialDocsUrl: 'https://github.com/2dust/v2rayN/wiki',
    officialDownloadUrl: 'https://github.com/2dust/v2rayN/releases',
    maintenanceStatus: '活跃维护（GitHub 开源）',
    compatibilityStatus: '官方明确支持 Xray / sing-box 内核与主流 VLESS/VMess/Reality 订阅',
    checkedAt: '2026-12-07',
    summary: 'Windows 生态最具代表性的 V2Ray/Xray 桌面图形客户端，原生支持 Xray-core 与 sing-box 双内核切换，适合 VLESS + Reality、VMess 及多协议机场订阅管理。',
    features: [
      '原生集成 Xray-core，对 VLESS + XTLS-Vision + Reality 支持最直接',
      '支持系统代理（System Proxy）与 TUN 虚拟网卡模式切换',
      '内置路由规则集（绕过大陆及局域网地址）与自定义 GeoSite/GeoIP',
      '支持批量真连接延迟测试（Real-Delay）与自动切换',
    ],
    installSteps: [
      '前往 GitHub 官方 Releases 页面（2dust/v2rayN），核对发布者为 2dust。',
      'Windows 用户优先下载包含完整内核的 `v2rayN-windows-64-With-Core.zip`（或对应 ARM64 版本），避免缺少内核导致无法启动。',
      '解压至非中文、非系统受保护目录（例如 `D:\\Tools\\v2rayN\\`），右键以普通权限或按需管理员运行 `v2rayN.exe`。',
    ],
    importSteps: [
      '在机场后台复制「V2Ray / 通用订阅链接」或「Clash/sing-box 订阅链接」。',
      '打开 v2rayN 主界面，点击顶部菜单「订阅分组」→「订阅分组设置」→「添加」。',
      '粘贴 URL 到「地址 (url)」栏并填写备注，点击确定保存。',
      '回到主界面点击「订阅分组」→「更新全部订阅（不通过代理）」，节点列表加载后按 Enter 设为活动服务器并开启「自动配置系统代理」。',
    ],
    cautions: [
      '切勿从搜索引擎广告位或第三方网盘下载所谓“汉化破解版 v2rayN”，存在植入恶意插件风险。',
      '若启用 TUN 模式拦截全系统流量，需以管理员身份运行 v2rayN 并关闭其他冲突的代理软件。',
    ],
  },
  {
    slug: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    aliases: ['Clash Verge', 'CVR'],
    category: '通用桌面客户端',
    platforms: ['Windows 10/11', 'macOS (Intel / Apple Silicon)', 'Linux'],
    architectures: ['x64', 'ARM64'],
    core: 'Mihomo (Clash.Meta)',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC', 'AnyTLS'],
    subscriptionFormats: ['Clash / Mihomo YAML', 'Base64（需转换或机场提供 Clash 链接）'],
    officialRepoUrl: 'https://github.com/clash-verge-rev/clash-verge-rev',
    officialDocsUrl: 'https://www.clashverge.dev/',
    officialDownloadUrl: 'https://github.com/clash-verge-rev/clash-verge-rev/releases',
    maintenanceStatus: '活跃维护（GitHub 开源）',
    compatibilityStatus: '官方明确支持 Mihomo 内核全部主流协议与 Clash YAML 规则集',
    checkedAt: '2026-12-07',
    summary: '基于 Tauri 与 Rust 构建的现代化跨平台代理客户端，内置 Mihomo (Clash.Meta) 内核，界面清爽且支持链式脚本覆写（Merge / Script），是目前桌面端管理机场 Clash 订阅的主力工具。',
    features: [
      '内置 Mihomo 内核，支持 VLESS Reality、Hysteria2、TUIC 等新协议',
      '内置轻量服务模式（Service Mode），Windows/macOS 下无需每次弹窗即可启用 TUN',
      '支持全局扩展脚本与覆写（Override），可统一为多机场注入自定义分流规则',
      '提供清晰的连接日志、DNS 面板与实时流量监控',
    ],
    installSteps: [
      '访问 `clash-verge-rev/clash-verge-rev` 官方 GitHub Releases 或官网 `clashverge.dev`。',
      'Windows 选择 `.exe` 安装包（x64 或 arm64）；macOS Intel 选 `x64.dmg`，M 系列芯片选 `aarch64.dmg`。',
      'macOS 首次打开如遇未签名提示，需在「系统设置 → 隐私与安全性」中确认允许运行。',
    ],
    importSteps: [
      '在机场面板复制「Clash 订阅链接」。',
      '打开 Clash Verge Rev 左侧「订阅 (Profiles)」栏目。',
      '将订阅 URL 粘贴至顶部输入框，点击「导入 (Import)」。',
      '点击导入后的订阅卡片使其处于激活高亮状态，随后在「设置」中开启「系统代理」或「TUN 模式」。',
    ],
    cautions: [
      '原版 Clash for Windows 已于 2023 年底停止维护，请勿继续使用旧版客户端或来路不明的镜像站点。',
      '如果机场仅提供 V2Ray Base64 链接，请优先在面板切换为 Clash/Mihomo 导出格式，或使用本地支持转换的客户端（如 v2rayN / Hiddify）。',
    ],
  },
  {
    slug: 'shadowrocket',
    name: 'Shadowrocket',
    aliases: ['小火箭', 'Rocket'],
    category: '移动端客户端',
    platforms: ['iOS 12+', 'iPadOS', 'macOS (Apple Silicon)'],
    architectures: ['ARM64'],
    core: '自研闭源核心',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC', 'Reality', 'WireGuard'],
    subscriptionFormats: ['Base64 通用订阅', 'Clash YAML', 'SIP008'],
    officialRepoUrl: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
    officialDocsUrl: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
    officialDownloadUrl: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
    maintenanceStatus: '活跃维护（App Store 付费应用）',
    compatibilityStatus: '官方明确支持 VLESS/Reality/Hysteria2 等协议，兼容绝大多数机场通用订阅',
    checkedAt: '2026-12-07',
    summary: 'iOS 与 iPadOS 平台上最普及的轻量级代理客户端（俗称“小火箭”），一次性买断价格较低，原生支持几乎所有现代协议与机场通用订阅格式。',
    features: [
      '支持直接扫描二维码或粘贴 Base64 / Clash 订阅链接导入',
      '内置“连通性测试”与分流规则配置（支持配置远程规则文件）',
      '支持按应用、按域名或按策略组（自动测速/故障转移）调度节点',
      'Apple Silicon Mac 可直接通过 App Store 安装运行',
    ],
    installSteps: [
      '准备一个非中国大陆地区的 Apple ID（如美区、港区、日区等）。',
      '在 App Store 切换至外区账号后搜索 `Shadowrocket`（开发者为 Shadow Launch Technology Limited）。',
      '购买并下载安装（注意辨别山寨同名免费或高价订阅制仿冒 App）。',
    ],
    importSteps: [
      '在 iPhone Safari 浏览器打开机场官网，点击「一键导入 Shadowrocket」或复制「通用订阅链接」。',
      '打开 Shadowrocket，点击右上角 `+` 号，类型选择 `Subscribe`。',
      '将订阅 URL 填入「URL」栏，填写备注后点击右上角「完成」。',
      '返回首页开启「全局路由」为「配置（Config）」，打开顶部连接开关并在系统弹窗中允许添加 VPN 配置。',
    ],
    cautions: [
      '中国大陆区 App Store 已下架该应用，切勿购买网络上来源不明的共享 Apple ID 登录 iCloud（仅可登录 App Store，否则存在锁机风险）。',
      '核对开发者名称，避免误购名称相似的欺诈应用。',
    ],
  },
  {
    slug: 'hiddify',
    name: 'Hiddify',
    aliases: ['Hiddify Next'],
    category: '全平台客户端',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    architectures: ['x64', 'ARM64'],
    core: 'sing-box',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC', 'Reality', 'SSH'],
    subscriptionFormats: ['sing-box JSON', 'Clash / Mihomo YAML', 'Base64 通用订阅'],
    officialRepoUrl: 'https://github.com/hiddify/hiddify-app',
    officialDocsUrl: 'https://hiddify.com/',
    officialDownloadUrl: 'https://github.com/hiddify/hiddify-app/releases',
    maintenanceStatus: '活跃维护（GitHub 开源）',
    compatibilityStatus: '基于 sing-box 内核，官方支持多格式订阅自动识别导入',
    checkedAt: '2026-12-07',
    summary: '基于 Flutter 与 sing-box 内核打造的全平台开源客户端，界面简洁直观，能够自动识别 Base64、Clash YAML 与 sing-box 订阅链接，非常适合跨设备统一使用习惯的新手与进阶用户。',
    features: [
      '一套界面覆盖桌面端与移动端五大系统，操作逻辑完全一致',
      '自动兼容解析 Base64、Clash、sing-box 等多种订阅格式',
      '内置预设分流地区规则（如绕过中国大陆地址）',
      '开源透明，支持中文界面与系统代理/VPN 模式切换',
    ],
    installSteps: [
      '前往 `hiddify/hiddify-app` 官方 GitHub Releases 页面或官网 `hiddify.com`。',
      '根据设备选择安装包（Windows `.exe` / Android `.apk` / macOS `.dmg` / iOS App Store）。',
    ],
    importSteps: [
      '复制任意机场提供的 V2Ray、Clash 或 sing-box 订阅链接。',
      '打开 Hiddify，点击首页中央「新建配置文件」→「从剪贴板添加」。',
      '导入成功后点击首页大型圆形连接按钮即可启动代理。',
    ],
    cautions: [
      '在设置中确认「地区（Region）」已设为 `China (cn)`，否则国内直连域名可能全部走代理通道消耗流量。',
    ],
  },
  {
    slug: 'sing-box',
    name: 'sing-box',
    aliases: ['SFI', 'SFM', 'SFA'],
    category: '全平台客户端',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    architectures: ['x64', 'ARM64'],
    core: 'sing-box 原生内核',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC', 'Reality', 'WireGuard'],
    subscriptionFormats: ['sing-box JSON (Profile)'],
    officialRepoUrl: 'https://github.com/SagerNet/sing-box',
    officialDocsUrl: 'https://sing-box.sagernet.org/',
    officialDownloadUrl: 'https://github.com/SagerNet/sing-box/releases',
    maintenanceStatus: '活跃维护（核心协议栈前沿）',
    compatibilityStatus: '原生仅支持标准 sing-box JSON 配置文件；若机场仅提供 Clash/Base64，需通过订阅转换或使用 Hiddify/Karing',
    checkedAt: '2026-12-07',
    summary: '新一代通用代理平台与协议内核，以高性能、极低内存占用和规范化的 JSON 路由规则著称。适合需要高度定制分流、Rule-set 与追求极客体验的用户。',
    features: [
      '内存占用极低，iOS (SFI) 与 Android (SFA) 后台续航表现优异',
      '原生支持 SRS 二进制规则集与精细化 DNS 分流',
      'Apple 生态 App Store 免费上架官方客户端（sing-box VT）',
    ],
    installSteps: [
      'iOS / macOS 用户可直接在非国区 App Store 搜索 `sing-box VT` 免费安装。',
      'Android 与桌面端从 GitHub `SagerNet/sing-box` Releases 下载对应二进制或客户端包。',
    ],
    importSteps: [
      '在机场面板确认是否直接提供「sing-box 订阅链接」。',
      '打开客户端「Profiles」→「New Profile」→ 选择「Remote」，填入 sing-box JSON 订阅地址并更新。',
    ],
    cautions: [
      '官方原生 sing-box 客户端不直接解析老旧的 Base64 或 Clash YAML 格式，导入前请确认机场是否提供 sing-box 专用订阅格式。',
    ],
  },
  {
    slug: 'karing',
    name: 'Karing',
    aliases: ['Karing Proxy'],
    category: '全平台客户端',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    architectures: ['x64', 'ARM64'],
    core: 'sing-box（兼容 Clash/V2Ray 格式导入）',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC', 'Reality'],
    subscriptionFormats: ['Clash YAML', 'Base64 通用订阅', 'sing-box JSON'],
    officialRepoUrl: 'https://github.com/KaringX/karing',
    officialDocsUrl: 'https://karing.app/',
    officialDownloadUrl: 'https://github.com/KaringX/karing/releases',
    maintenanceStatus: '活跃维护（GitHub 开源 + App Store）',
    compatibilityStatus: '基于 sing-box 内核并内置多格式转换引擎，兼容主流机场订阅',
    checkedAt: '2026-12-07',
    summary: '基于 sing-box 内核构建的跨平台工具，最大特点是直接内置了对 Clash YAML、V2Ray Base64 与 sing-box 订阅的兼容解析，且在 iOS 非国区商店免费提供。',
    features: [
      'iOS 端免费替代方案之一，无需购买付费 App 即可使用完整 sing-box 协议栈',
      '支持合并多个机场订阅并统一应用同一套路由分流规则',
      '支持自动测速、DNS 泄漏防护与自定义分流组',
    ],
    installSteps: [
      'iOS 用户可在外区 App Store 搜索 `Karing` 免费获取；桌面与 Android 用户前往 `KaringX/karing` GitHub Releases 下载。',
    ],
    importSteps: [
      '复制机场提供的任意常见订阅链接（Clash 或 V2Ray 均可）。',
      '打开 Karing →「添加配置」→「添加配置链接」，粘贴 URL 后点击右上角保存并拉取节点。',
    ],
    cautions: [
      '合并多个订阅时建议在规则设置中明确分流策略，避免不同机场的策略组名称冲突。',
    ],
  },
];
