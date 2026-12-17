export interface KeywordAssignment {
  keyword: string;
  intent: '核心主词' | '年度专题' | '场景榜单' | '品牌词' | '套餐价格' | '技术百科' | '客户端教程' | '故障排查';
  primaryUrl: string;
  secondaryKeywords: string[];
  targetTitle: string;
}

export const KEYWORD_MAP: KeywordAssignment[] = [
  {
    keyword: '机场推荐',
    intent: '核心主词',
    primaryUrl: '/',
    secondaryKeywords: ['机场推荐榜', '好用的机场推荐', '机场百科'],
    targetTitle: '机场推荐｜2027机场推荐榜、稳定便宜高性价比机场指南 - 机场百科',
  },
  {
    keyword: '2027机场推荐',
    intent: '年度专题',
    primaryUrl: '/annual/2027/',
    secondaryKeywords: ['2027年机场推荐', '2027机场选购指南'],
    targetTitle: '2027机场推荐终极指南｜线路趋势、套餐成本与12家品牌选购参考 - 机场百科',
  },
  {
    keyword: '2026机场推荐',
    intent: '年度专题',
    primaryUrl: '/annual/2026/',
    secondaryKeywords: ['2026机场推荐回顾', '2026机场年度总结'],
    targetTitle: '2026机场推荐年度回顾｜节点线路演变与品牌资料盘点 - 机场百科',
  },
  {
    keyword: '机场推荐榜',
    intent: '场景榜单',
    primaryUrl: '/rankings/',
    secondaryKeywords: ['机场分类推荐榜', '机场场景榜单'],
    targetTitle: '机场分类推荐榜｜按稳定、便宜、专线、按量付费场景分类 - 机场百科',
  },
  {
    keyword: '稳定机场推荐',
    intent: '场景榜单',
    primaryUrl: '/rankings/stable/',
    secondaryKeywords: ['稳定机场', '靠谱机场推荐'],
    targetTitle: '稳定机场推荐｜高可用网络线路与长期稳定选型指南 - 机场百科',
  },
  {
    keyword: '便宜机场推荐',
    intent: '场景榜单',
    primaryUrl: '/rankings/budget/',
    secondaryKeywords: ['便宜机场', '低价机场套餐'],
    targetTitle: '便宜机场推荐｜低预算月付与按量付费套餐真实成本拆解 - 机场百科',
  },
  {
    keyword: '性价比机场推荐',
    intent: '场景榜单',
    primaryUrl: '/rankings/value/',
    secondaryKeywords: ['高性价比机场', '单GB低价机场'],
    targetTitle: '性价比机场推荐｜综合单GB成本与线路规格选型指南 - 机场百科',
  },
  {
    keyword: '好用机场推荐',
    intent: '场景榜单',
    primaryUrl: '/rankings/beginner/',
    secondaryKeywords: ['好用机场', '新手机场推荐'],
    targetTitle: '好用机场推荐｜新手低门槛订阅与客户端一键导入指南 - 机场百科',
  },
  {
    keyword: '机场品牌库',
    intent: '品牌词',
    primaryUrl: '/airports/',
    secondaryKeywords: ['机场品牌档案', '12家机场汇总'],
    targetTitle: '机场品牌库｜12家机场品牌完整档案与核验资料 - 机场百科',
  },
  {
    keyword: '边缘节点',
    intent: '品牌词',
    primaryUrl: '/airports/bianyuan-jiedian/',
    secondaryKeywords: ['边缘节点机场', '边缘节点套餐', '边缘节点注册'],
    targetTitle: '边缘节点机场档案｜套餐价格、线路规格与官方注册入口 - 机场百科',
  },
  {
    keyword: '机场套餐对比',
    intent: '套餐价格',
    primaryUrl: '/plans/',
    secondaryKeywords: ['机场套餐数据库', '机场价格比较'],
    targetTitle: '机场套餐数据库｜月付、年付与一次性不限时套餐全库对比 - 机场百科',
  },
  {
    keyword: '机场对比中心',
    intent: '套餐价格',
    primaryUrl: '/compare/',
    secondaryKeywords: ['机场横向对比', '机场参数对比'],
    targetTitle: '机场对比中心｜多品牌套餐、线路、协议与设备限制横向比对 - 机场百科',
  },
  {
    keyword: '网络线路百科',
    intent: '技术百科',
    primaryUrl: '/wiki/',
    secondaryKeywords: ['IPLC', 'IEPL', '中转线路', '网络协议百科'],
    targetTitle: '网络线路与协议百科｜60个机场核心技术词条全解析 - 机场百科',
  },
  {
    keyword: '客户端百科',
    intent: '客户端教程',
    primaryUrl: '/guides/',
    secondaryKeywords: ['Clash Verge Rev教程', 'Shadowrocket教程', 'Mihomo教程'],
    targetTitle: '机场客户端百科与使用教程｜Clash、Shadowrocket、sing-box全平台指南 - 机场百科',
  },
  {
    keyword: '机场故障排查',
    intent: '故障排查',
    primaryUrl: '/troubleshooting/',
    secondaryKeywords: ['订阅更新失败', '节点超时', '机场连不上'],
    targetTitle: '机场故障排查中心｜订阅失败、节点超时与DNS异常自助诊断 - 机场百科',
  },
  {
    keyword: '机场常见问题',
    intent: '技术百科',
    primaryUrl: '/faq/',
    secondaryKeywords: ['机场FAQ', '科学上网常见问题'],
    targetTitle: '机场常见问题 FAQ｜300条去重高价值问答总库 - 机场百科',
  },
];
