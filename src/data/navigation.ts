export interface NavChild {
  label: string;
  href: string;
}

export interface NavCategory {
  id: string;
  label: string;
  href: string;
  children?: NavChild[];
}

export const LEFT_NAV: NavCategory[] = [
  {
    id: 'home',
    label: '机场推荐',
    href: '/',
  },
  {
    id: 'annual',
    label: '年度机场推荐',
    href: '/annual/',
    children: [
      { label: '2027 机场推荐指南', href: '/annual/2027/' },
      { label: '2026 机场年度回顾', href: '/annual/2026/' },
    ],
  },
  {
    id: 'rankings',
    label: '分类推荐榜',
    href: '/rankings/',
    children: [
      { label: '稳定机场专题', href: '/rankings/stable/' },
      { label: '便宜机场专题', href: '/rankings/budget/' },
      { label: '性价比机场专题', href: '/rankings/value/' },
      { label: '好用与新手专题', href: '/rankings/beginner/' },
    ],
  },
  {
    id: 'airports',
    label: '机场品牌库',
    href: '/airports/',
    children: [
      { label: '边缘节点（主推）', href: '/airports/bianyuan-jiedian/' },
      { label: '全部 12 家品牌档案', href: '/airports/' },
    ],
  },
  {
    id: 'plans',
    label: '套餐数据库',
    href: '/plans/',
  },
  {
    id: 'compare',
    label: '机场对比中心',
    href: '/compare/',
  },
  {
    id: 'wiki',
    label: '网络线路百科',
    href: '/wiki/',
  },
  {
    id: 'clients',
    label: '客户端百科',
    href: '/guides/',
  },
  {
    id: 'tutorials',
    label: '使用教程',
    href: '/articles/',
  },
  {
    id: 'troubleshooting',
    label: '故障排查',
    href: '/troubleshooting/',
  },
  {
    id: 'faq',
    label: '常见问题',
    href: '/faq/',
  },
  {
    id: 'changelog',
    label: '更新记录',
    href: '/changelog/',
  },
];

export const TOP_NAV = [
  { label: '机场推荐', href: '/' },
  { label: '分类榜单', href: '/rankings/' },
  { label: '品牌库', href: '/airports/' },
  { label: '套餐库', href: '/plans/' },
  { label: '网络百科', href: '/wiki/' },
  { label: '实用工具', href: '/tools/' },
];
