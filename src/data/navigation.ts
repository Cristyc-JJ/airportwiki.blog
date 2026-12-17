export interface NavChild {
  label: string;
  href: string;
}

export interface NavGroup {
  id: string;
  label: string;
  defaultOpen?: boolean;
  items: NavChild[];
}

// 第四部分：第一层主导航（10项）
export const TOP_MAIN_NAV: NavChild[] = [
  { label: '首页', href: '/' },
  { label: '机场推荐', href: '/rankings/' },
  { label: '分类榜单', href: '/rankings/#matrix' },
  { label: '机场评测', href: '/articles/?cat=brand-review' },
  { label: '品牌大全', href: '/airports/' },
  { label: '套餐对比', href: '/plans/' },
  { label: '机场百科', href: '/wiki/' },
  { label: '客户端', href: '/guides/' },
  { label: '实用工具', href: '/tools/' },
  { label: '常见问题', href: '/faq/' },
];

// 第四部分：第二层横向专题导航（14项，全部真实独立 URL）
export const TOP_TOPIC_NAV: NavChild[] = [
  { label: '2027机场推荐', href: '/annual/2027/' },
  { label: '2026机场推荐', href: '/annual/2026/' },
  { label: '稳定机场推荐', href: '/rankings/stable/' },
  { label: '便宜机场推荐', href: '/rankings/budget/' },
  { label: '性价比机场推荐', href: '/rankings/value/' },
  { label: '好用机场推荐', href: '/rankings/beginner/' },
  { label: '高速机场推荐', href: '/rankings/high-speed/' },
  { label: 'AI机场推荐', href: '/rankings/ai/' },
  { label: 'IPLC专线机场', href: '/rankings/iplc/' },
  { label: 'IEPL专线机场', href: '/rankings/iepl/' },
  { label: '流媒体机场推荐', href: '/rankings/streaming/' },
  { label: 'Clash机场推荐', href: '/rankings/clash/' },
  { label: '小火箭机场推荐', href: '/rankings/shadowrocket/' },
  { label: '新手机场推荐', href: '/rankings/newbie/' },
];

// 第五部分：全站左侧栏完整折叠分类树（6大分组）
export const LEFT_TREE: NavGroup[] = [
  {
    id: 'annual',
    label: '年度机场推荐',
    defaultOpen: true,
    items: [
      { label: '2027机场推荐榜', href: '/annual/2027/' },
      { label: '2026机场推荐榜', href: '/annual/2026/' },
      { label: '年度机场选购指南', href: '/annual/' },
    ],
  },
  {
    id: 'pricing',
    label: '价格分类',
    defaultOpen: true,
    items: [
      { label: '便宜机场推荐', href: '/rankings/budget/' },
      { label: '平价机场推荐', href: '/rankings/value/' },
      { label: '高性价比机场', href: '/articles/cost-effective-airport-guide/' },
      { label: '月付机场', href: '/plans/#monthly' },
      { label: '年付机场', href: '/rankings/yearly/' },
      { label: '一次性流量机场', href: '/plans/#onetime' },
    ],
  },
  {
    id: 'stability',
    label: '稳定性分类',
    defaultOpen: false,
    items: [
      { label: '稳定机场', href: '/rankings/stable/' },
      { label: '高速机场', href: '/rankings/high-speed/' },
      { label: 'IPLC专线机场', href: '/rankings/iplc/' },
      { label: 'IEPL专线机场', href: '/rankings/iepl/' },
      { label: '中转机场', href: '/wiki/transit-line/' },
    ],
  },
  {
    id: 'scenarios',
    label: '使用场景',
    defaultOpen: false,
    items: [
      { label: 'AI机场', href: '/rankings/ai/' },
      { label: 'ChatGPT机场', href: '/rankings/chatgpt/' },
      { label: 'Gemini机场', href: '/articles/ai-gemini-network-requirements/' },
      { label: 'Claude机场', href: '/articles/ai-claude-network-requirements/' },
      { label: '流媒体机场', href: '/rankings/streaming/' },
      { label: '新手机场', href: '/rankings/newbie/' },
    ],
  },
  {
    id: 'clients',
    label: '客户端分类',
    defaultOpen: false,
    items: [
      { label: 'Clash机场', href: '/rankings/clash/' },
      { label: '小火箭机场', href: '/rankings/shadowrocket/' },
      { label: 'sing-box机场', href: '/guides/sing-box/' },
      { label: 'Windows使用指南', href: '/articles/guide-clash-verge-rev-windows/' },
      { label: 'macOS使用指南', href: '/articles/guide-clash-verge-rev-macos/' },
      { label: 'Android使用指南', href: '/articles/guide-sing-box-android-setup/' },
      { label: 'iOS使用指南', href: '/articles/guide-shadowrocket-ios-setup/' },
    ],
  },
  {
    id: 'docs',
    label: '资料与百科',
    defaultOpen: true,
    items: [
      { label: '机场品牌档案', href: '/airports/' },
      { label: '机场评测', href: '/articles/?cat=brand-review' },
      { label: '套餐数据库', href: '/plans/' },
      { label: '网络线路百科', href: '/wiki/#line' },
      { label: '网络协议百科', href: '/wiki/#protocol' },
      { label: '客户端知识库', href: '/guides/' },
      { label: '机场选购指南', href: '/articles/subscription-plan-buying-guide/' },
      { label: '故障排查', href: '/troubleshooting/' },
      { label: '机场FAQ', href: '/faq/' },
      { label: '更新记录', href: '/changelog/' },
    ],
  },
];
