export interface NavItem {
  label: string;
  href: string;
  code: string;
  description: string;
}

export const SITE_META = {
  name: 'V2Ray机场图鉴',
  englishName: 'V2Ray Airport Atlas',
  slogan: '先看懂协议，再选对订阅。',
  domain: 'https://v2rayjichang.homes',
  tagline: 'V2Ray技术知识、机场推荐、品牌档案、独立评测、客户端教程、订阅知识与网络故障排查综合门户。',
  updatedAt: '2026-12-07',
  devNoindex: true, // 开发阶段保持 noindex，正式上线验收后可切换为 false
};

export const PRIMARY_NAV: NavItem[] = [
  { label: '首页', href: '/', code: 'IDX-00', description: '技术地图总览与选型入口' },
  { label: '机场推荐', href: '/airports/', code: 'ARC-01', description: '30家机场排行榜与品牌档案' },
  { label: 'V2Ray技术', href: '/v2ray/', code: 'TECH-02', description: 'V2Ray / Xray / VMess / VLESS / Reality 协议' },
  { label: '客户端', href: '/clients/', code: 'CLI-03', description: 'v2rayN / v2rayNG / 小火箭 / Clash / sing-box' },
  { label: '订阅与教程', href: '/tutorials/', code: 'SUB-04', description: '订阅格式、导入配置与分流实操' },
  { label: '节点与线路', href: '/nodes/', code: 'NET-05', description: 'IEPL/IPLC/BGP/CN2 与延迟丢包解析' },
  { label: '故障排查', href: '/troubleshooting/', code: 'FIX-06', description: '订阅更新失败、超时与断流排障' },
];

export const FOOTER_COLUMNS = [
  {
    title: '栏目导航 · ATLAS INDEX',
    links: [
      { label: '机场推荐与30家排行', href: '/airports/' },
      { label: 'V2Ray 技术与协议百科', href: '/v2ray/' },
      { label: '全平台客户端档案', href: '/clients/' },
      { label: '订阅与导入教程', href: '/tutorials/' },
      { label: '节点与线路原理', href: '/nodes/' },
      { label: '故障排查手册', href: '/troubleshooting/' },
    ],
  },
  {
    title: '工具与数据 · TOOLS & DATA',
    links: [
      { label: '全站检索', href: '/search/' },
      { label: '套餐流量成本与倍率计算器', href: '/tools/calculator/' },
      { label: 'HTML 网站地图', href: '/sitemap/' },
      { label: 'XML Sitemap', href: '/sitemap-index.xml' },
      { label: 'RSS 订阅', href: '/rss.xml' },
    ],
  },
  {
    title: '档案规范与披露 · GOVERNANCE',
    links: [
      { label: '关于本站 (V2Ray机场图鉴)', href: '/about/' },
      { label: '编辑与评测方法', href: '/methodology/' },
      { label: '商业推广披露', href: '/disclosure/' },
      { label: '隐私政策', href: '/privacy/' },
      { label: '免责声明', href: '/disclaimer/' },
    ],
  },
];
