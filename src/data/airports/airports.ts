export interface AirportBrand {
  slug: string;
  name: string;
  isFeatured: boolean;
  registerUrl: string;
  registerUrls?: string[];
  logoPath: string;
  logoAlt: string;
  logoStatus: '官方品牌Logo';
  positioning: string;
  serviceType: string;
  intro: string;
  lineType: string;
  regions: string;
  nodeInfo: string;
  trafficResetRule: string;
  multiplierRule: string;
  clients: string[];
  deviceLimit: string;
  promoInfo: string;
  pros: string[];
  limitations: string[];
  suitableFor: string[];
  refundPolicy: string;
  sources: { label: string; url: string; verifiedAt: string }[];
  conflictNotes?: string;
  lastVerified: string;
  changelog: { date: string; note: string }[];
  brandFaqs: { q: string; a: string }[];
}

export const AIRPORTS: AirportBrand[] = [
  {
    slug: 'bianyuan-jiedian',
    name: '边缘节点',
    isFeatured: true,
    registerUrl: '/go/edgenova/',
    registerUrls: [
      'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    ],
    logoPath: '/logos/bianyuan-jiedian.webp',
    logoAlt: '边缘节点官方品牌 Logo - 机场百科',
    logoStatus: '官方品牌Logo',
    positioning: '全线 IPLC 1x 倍率专线机场（本站唯一重点推荐品牌）',
    serviceType: 'IPLC 跨境专线代理与多端订阅服务',
    intro:
      '边缘节点是机场百科唯一重点推荐的机场服务品牌，采用全线 IPLC 专线架构与统一 1x 流量倍率策略，面向注重晚高峰连通稳定性、低丢包率及主流流媒体/AI 工具访问体验的用户提供月付、限时年付及一次性不限时流量方案。',
    lineType: '全线 IPLC 专线',
    regions: '200+ 全球节点（含香港、日本、新加坡、美国等主流地区，完整列表以官网为准）',
    nodeInfo: '公开资料标注覆盖 200+ 全球节点，全节点统一 1x 倍率；独立实测延迟与丢包数据待核验。',
    trafficResetRule: '月付及年付套餐按计费周期重置，一次性不限时套餐不按月重置（以官网实时规则为准）。',
    multiplierRule: '1x（全节点统一 1x 倍率）',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box', 'v2rayN', 'Hiddify', 'Stash', 'Loon', 'Surge'],
    deviceLimit: '待核验（以官网购买页实时说明为准）',
    promoInfo: '优惠码 xk808（极界·标准套餐参考 8 折，具体适用档位与有效期以官网结算为准）',
    pros: [
      '全线采用 IPLC 专线架构，无需经过公网常规拥堵路由',
      '全节点统一 1x 倍率，流量消耗预期透明，不因高峰时段翻倍扣费',
      '同时提供月付、限时年付与一次性不限时套餐，覆盖试用与备用需求',
    ],
    limitations: [
      '部分冷门小众国家节点可用性以官网实时节点表为准',
      '限时年付及一次性档位实际在售规格以官网结算页为准',
    ],
    suitableFor: [
      '需要长期稳定连接 AI 工具（ChatGPT/Claude）与海外办公系统的用户',
      '希望流量倍率透明、不想复杂计算高倍率扣费的新手与进阶用户',
      '需要一次性不限时流量包作为备用线路的用户',
    ],
    refundPolicy: '待核验（建议购买前先通过低周期套餐测试，并以官网服务条款为准）',
    sources: [
      { label: '参考资料来源 A（fanqiangjichang.cc）', url: 'https://fanqiangjichang.cc/brands/bianyuanjiedian/', verifiedAt: '2026-12-17' },
      { label: '参考资料来源 B（jichangssr.vip）', url: 'https://jichangssr.vip/airports/bianyuan-jiedian/', verifiedAt: '2026-12-17' },
    ],
    lastVerified: '2026-12-17',
    changelog: [
      { date: '2026-12-17', note: '完成品牌档案建档与官方 Logo 本地化配置，统一套餐核验口径。' },
    ],
    brandFaqs: [
      { q: '边缘节点的流量倍率是多少？', a: '根据参考资料标注，边缘节点采用全节点统一 1x 倍率规则，实际以官网实时节点列表显示为准。' },
      { q: '边缘节点适合新手使用吗？', a: '支持 Clash Verge Rev、Shadowrocket、sing-box 等主流客户端订阅导入，1x 倍率也降低了流量估算门槛。' },
      { q: '边缘节点有不限时套餐吗？', a: '公开参考资料显示提供一次性不限时流量档位，不限时流量套餐参考规格为 200GB（¥168），具体以官网实际在售档位为准。' },
    ],
  },
  {
    slug: 'jilianyun',
    name: '极连云',
    isFeatured: false,
    registerUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    logoPath: '/logos/jilianyun.webp',
    logoAlt: '极连云官方品牌 Logo - 机场百科',
    logoStatus: '官方品牌Logo',
    positioning: '梯度月付/年付大流量专线机场',
    serviceType: '多档位月付/年付订阅代理服务',
    intro:
      '极连云提供从 60GB 轻量年付体验到 1.0TB 尊享档的多梯度流量套餐，覆盖日常办公、4K 流媒体与多端共享等不同用量需求，参考资料标注其基础档采用 1x 倍率。',
    lineType: '专线中转（具体节点拓扑以官网实时说明为准）',
    regions: '主流热门地区节点（香港、日本、新加坡、美国等，完整列表以官网为准）',
    nodeInfo: '公开资料标注基础套餐为 1x 倍率，具体节点数量与落地地区分布待核验。',
    trafficResetRule: '月付及年付按月度周期重置流量，具体重置日规则以官网面板为准。',
    multiplierRule: '基础档标注 1x 倍率，其余节点倍率以官网实时标注为准',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box', 'v2rayN', 'Hiddify'],
    deviceLimit: '待核验（尊享档标注适合多端共享，具体设备数限制以官网为准）',
    promoInfo: '优惠码 JLY888（适用范围与折扣比例以官网结算为准）',
    pros: [
      '套餐流量梯度完整，覆盖 60GB 至 1.0TB 多类用量场景',
      '同时提供月付、年付及轻量年付体验档（¥96/年）',
    ],
    limitations: [
      '季付与半年付规则在公开参考资料中未明确列出，需以官网为准',
      '独立实测延迟与丢包率数据待核验',
    ],
    suitableFor: [
      '需要 200GB–1TB 中大流量月度配额的流媒体与多端用户',
      '希望先以轻量年付低成本体验的用户',
    ],
    refundPolicy: '待核验（以官网服务条款为准）',
    sources: [
      { label: '参考资料来源 A（fanqiangjichang.cc）', url: 'https://fanqiangjichang.cc/brands/jilianyun/', verifiedAt: '2026-12-17' },
      { label: '参考资料来源 B（jichangssr.vip）', url: 'https://jichangssr.vip/airports/jilianyun/', verifiedAt: '2026-12-17' },
    ],
    lastVerified: '2026-12-17',
    changelog: [
      { date: '2026-12-17', note: '完成极连云基础档案与 5 档参考套餐录入。' },
    ],
    brandFaqs: [
      { q: '极连云起步月付价格是多少？', a: '参考资料记录极连云基础套餐（100GB/月）月付为 ¥18，年付 ¥172.8，另有 60GB/月限时年付体验档 ¥96/年。' },
      { q: '极连云支持哪些客户端？', a: '兼容主流通用订阅协议，可使用 Clash Verge Rev、Shadowrocket、v2rayN 等导入订阅。' },
    ],
  },
  {
    slug: 'guangnianti',
    name: '光年梯',
    isFeatured: false,
    registerUrl: 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz',
    logoPath: '/logos/guangnianti.webp',
    logoAlt: '光年梯官方品牌 Logo - 机场百科',
    logoStatus: '官方品牌Logo',
    positioning: '清晰梯度定价与按购买日重置流量机场',
    serviceType: '月付/年付订阅代理服务',
    intro:
      '光年梯提供入门版（110GB/月）至至尊版（900GB/月）以及年付限时套餐（50GB/月），参考资料显示其支持长周期折扣与 8 折优惠码，并明确标注每 30 天按购买日重置流量。',
    lineType: '专线中转（详细架构以官网为准）',
    regions: '主流热门地区节点（完整列表以官网为准）',
    nodeInfo: '入门版标注 1x 倍率，节点总数与各地区延迟待核验。',
    trafficResetRule: '参考资料标注每 30 天按购买日重置（年付限时套餐）。',
    multiplierRule: '1x（入门版标注，其他节点以官网实时标注为准）',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box', 'v2rayN', 'Stash'],
    deviceLimit: '待核验（以官网购买页说明为准）',
    promoInfo: '优惠码 GNT80（参考 8 折，可叠加长周期折扣需以官网结算为准）',
    pros: [
      '入门版 110GB/月定价 ¥18，单 GB 参考成本较低',
      '明确标注按购买日每 30 天重置，避免月末购买浪费',
    ],
    limitations: [
      '未提供公开的季付、半年付及一次性不限时套餐资料',
      '具体设备连接数上限待核验',
    ],
    suitableFor: [
      '重视每 30 天按购买日重置机制的月付/年付用户',
      '需要 110GB–900GB 阶梯流量的个人或家庭用户',
    ],
    refundPolicy: '待核验（以官网服务条款为准）',
    sources: [
      { label: '参考资料来源 A（fanqiangjichang.cc）', url: 'https://fanqiangjichang.cc/brands/guangnianti/', verifiedAt: '2026-12-17' },
      { label: '参考资料来源 B（jichangssr.vip）', url: 'https://jichangssr.vip/airports/guangnianti/', verifiedAt: '2026-12-17' },
    ],
    lastVerified: '2026-12-17',
    changelog: [
      { date: '2026-12-17', note: '录入光年梯 5 档套餐参考资料及重置规则说明。' },
    ],
    brandFaqs: [
      { q: '光年梯的流量什么时候重置？', a: '公开参考资料显示其年付限时套餐按购买日每 30 天重置一次，其他档位建议在面板确认。' },
      { q: '光年梯有年付优惠吗？', a: '除常规月付年付折算外，另有 50GB/月年付限时套餐（参考 ¥89/年）。' },
    ],
  },
  {
    slug: 'sujie',
    name: '速界',
    isFeatured: false,
    registerUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    logoPath: '/logos/sujie.webp',
    logoAlt: '速界官方品牌 Logo - 机场百科',
    logoStatus: '官方品牌Logo',
    positioning: '支持月/季/半年/年多周期且标注不限设备的机场',
    serviceType: '全周期订阅代理服务',
    intro:
      '速界是少数在公开参考资料中完整列出月付、季付、半年付及年付价格体系的品牌，流量从 150GB/月起跳至 1200GB/月，并标注支持不限设备数量使用。',
    lineType: '高速中转/专线（具体线路明细以官网为准）',
    regions: '主流热门地区节点（完整列表以官网为准）',
    nodeInfo: '流量倍率标注以官网实时节点为准，高流量档位面向 4K/8K 影音与团队场景。',
    trafficResetRule: '按订阅周期每月重置，具体结算日以官网后台显示为准。',
    multiplierRule: '以官网实时节点标注为准',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box', 'v2rayN', 'Loon', 'Surge'],
    deviceLimit: '公开参考资料标注不限设备数（须遵守合理使用与防共享滥用条款）',
    promoInfo: '优惠码 sujie888（具体折扣以官网结算为准）',
    pros: [
      '完整支持月付、季付、半年付、年付四种周期，选择灵活',
      '标注不限设备数，适合拥有手机、平板、电脑等多台终端的用户',
    ],
    limitations: [
      '起步月付 ¥25（150GB），无 10 元级别超小流量入门包',
      '节点倍率非统一 1x，部分特殊节点可能存在不同倍率',
    ],
    suitableFor: [
      '同时使用多台设备且不想受限同时在线设备数的用户',
      '需要季付或半年付等中等付费周期的用户',
    ],
    refundPolicy: '待核验（以官网服务条款为准）',
    sources: [
      { label: '参考资料来源 A（fanqiangjichang.cc）', url: 'https://fanqiangjichang.cc/brands/sujie/', verifiedAt: '2026-12-17' },
      { label: '参考资料来源 B（jichangssr.vip）', url: 'https://jichangssr.vip/airports/sujie/', verifiedAt: '2026-12-17' },
    ],
    lastVerified: '2026-12-17',
    changelog: [
      { date: '2026-12-17', note: '完成速界全周期套餐（月/季/半年/年）档案录入。' },
    ],
    brandFaqs: [
      { q: '速界支持季付和半年付吗？', a: '是的，公开资料显示速界极速版、超速版、光速版均提供月付、季付、半年付和年付四档周期。' },
      { q: '速界限制同时在线设备数量吗？', a: '参考资料标注其极速版等套餐不限设备数，但请避免公开分享订阅链接导致风控封禁。' },
    ],
  },
  {
    slug: 'kuaili',
    name: '快狸',
    isFeatured: false,
    registerUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    logoPath: '/logos/kuaili.webp',
    logoAlt: '快狸官方品牌 Logo - 机场百科',
    logoStatus: '官方品牌Logo',
    positioning: '低门槛月付试水与 250GB 性价比主力档机场',
    serviceType: '阶梯月付订阅代理服务',
    intro:
      '快狸提供 ¥15/月（50GB）的低门槛试水套餐，以及 100GB（¥22）、250GB（¥35）、500GB（¥95）等月付档位，兼顾低预算新手与日常主力需求。',
    lineType: '专线/中转混合（以官网实时节点标注为准）',
    regions: '主流热门地区节点（完整列表以官网为准）',
    nodeInfo: '节点总数与各地区延迟待核验，倍率以官网节点实时标注为准。',
    trafficResetRule: '按月度订阅周期重置，具体以官网面板为准。',
    multiplierRule: '以官网节点实时标注为准',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box', 'v2rayN'],
    deviceLimit: '待核验（以官网购买页说明为准）',
    promoInfo: '优惠码 kl888（具体优惠幅度以官网结算为准）',
    pros: [
      '月猩小包仅 ¥15/月，适合低成本试水或轻量网页浏览',
      '灵狸标准版 ¥35/月提供 250GB 流量，月度单 GB 参考成本较低',
    ],
    limitations: [
      '季付、半年付、年付及一次性套餐均需以官网实时上架为准',
      '独立实测速度与稳定性数据待核验',
    ],
    suitableFor: [
      '预算在 15–35 元/月、希望灵活按月付费的新手或学生群体',
      '日常使用 AI 工具与中等频次高清视频的用户',
    ],
    refundPolicy: '待核验（以官网服务条款为准）',
    sources: [
      { label: '参考资料来源 A（fanqiangjichang.cc）', url: 'https://fanqiangjichang.cc/brands/kuaili/', verifiedAt: '2026-12-17' },
      { label: '参考资料来源 B（jichangssr.vip）', url: 'https://jichangssr.vip/airports/kuaili/', verifiedAt: '2026-12-17' },
    ],
    lastVerified: '2026-12-17',
    changelog: [
      { date: '2026-12-17', note: '完成快狸 4 档月付套餐档案建档。' },
    ],
    brandFaqs: [
      { q: '快狸最便宜的套餐多少钱？', a: '参考资料记录月猩小包（50GB/月）为 ¥15/月，适合轻量使用或前期测试。' },
    ],
  },
  {
    slug: 'kexinyun',
    name: '可信云',
    isFeatured: false,
    registerUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    logoPath: '/logos/kexinyun.webp',
    logoAlt: '可信云官方品牌 Logo - 机场百科',
    logoStatus: '官方品牌Logo',
    positioning: '涵盖轻量年付包与大流量专业档的订阅服务',
    serviceType: '月付/年付代理订阅服务',
    intro:
      '可信云提供 60GB/月小流量包（月付 ¥15 / 年付 ¥96）以及 150GB、300GB、600GB 三档主力月付套餐，适合从轻度查询到重度办公的不同用户。',
    lineType: '专线/中转（具体线路构成以官网为准）',
    regions: '主流热门地区节点（完整列表以官网为准）',
    nodeInfo: '节点倍率与地区分布以官网实时节点列表为准，独立实测数据待核验。',
    trafficResetRule: '按订阅周期重置，具体规则以官网后台为准。',
    multiplierRule: '以官网节点实时标注为准',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box', 'v2rayN'],
    deviceLimit: '待核验（以官网说明为准）',
    promoInfo: '8 折优惠码 kxy80（适用档位以官网结算为准）',
    pros: [
      '60GB 小流量包同时支持月付 ¥15 与年付 ¥96（折合 ¥8/月）',
      '提供 8 折优惠码与 150GB–600GB 标准阶梯档位',
    ],
    limitations: [
      '基础版以上档位的年付价格在公开资料中未列明，需以官网为准',
      '无季付、半年付公开记录',
    ],
    suitableFor: [
      '每月流量需求在 60GB 以内、追求百元以内年付方案的用户',
      '需要 150GB–300GB 日常办公与 AI 访问的用户',
    ],
    refundPolicy: '待核验（以官网服务条款为准）',
    sources: [
      { label: '参考资料来源 A（fanqiangjichang.cc）', url: 'https://fanqiangjichang.cc/brands/kexinyun/', verifiedAt: '2026-12-17' },
      { label: '参考资料来源 B（jichangssr.vip）', url: 'https://jichangssr.vip/airports/kexinyun/', verifiedAt: '2026-12-17' },
    ],
    lastVerified: '2026-12-17',
    changelog: [
      { date: '2026-12-17', note: '完成可信云品牌档案与套餐数据录入。' },
    ],
    brandFaqs: [
      { q: '可信云有年付便宜套餐吗？', a: '参考资料显示其月付小流量包（60GB/月）年付价为 ¥96，折合每月 ¥8。' },
    ],
  },
  {
    slug: 'yunjiexian',
    name: '云界线',
    isFeatured: false,
    registerUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    logoPath: '/logos/yunjiexian.webp',
    logoAlt: '云界线官方品牌 Logo - 机场百科',
    logoStatus: '官方品牌Logo',
    positioning: 'IEPL 基础专线架构、轻量日常与备用线路机场',
    serviceType: 'IEPL 专线代理订阅服务',
    intro:
      '云界线采用 IEPL 基础专线架构，公开资料标注覆盖 120+ 节点（含美国、日本、新加坡等主流地区），定位轻量日常使用与备用线路场景。',
    lineType: 'IEPL 基础专线',
    regions: '120+ 节点（含美国、日本、新加坡等主流地区，完整列表以官网为准）',
    nodeInfo: '第三方公开参考平均延迟约 40ms，本站独立实测待核验；流量额度以官网实时档位为准。',
    trafficResetRule: '以官网实时购买页及用户面板说明为准。',
    multiplierRule: '以官网节点实时标注为准',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box', 'v2rayN', 'Hiddify'],
    deviceLimit: '待核验（以官网购买页说明为准）',
    promoInfo: '优惠码 yjx888（7 折，月付原价 ¥22，折后 ¥15.40 起）',
    pros: [
      '采用 IEPL 基础专线架构，兼顾日常连通性',
      '支持 7 折优惠码，起步门槛较低（¥15.40 起）',
    ],
    limitations: [
      '公开参考资料未列明各档位具体 GB 流量配额，需登录官网核对',
      '定位偏轻量与备用，超高并发大流量需求需核实高阶档位',
    ],
    suitableFor: [
      '寻找 IEPL 专线备用线路或轻量日常使用方案的用户',
      '主要访问美国、日本、新加坡等主流地区节点的用户',
    ],
    refundPolicy: '待核验（以官网服务条款为准）',
    sources: [
      { label: '参考资料来源 A（fanqiangjichang.cc）', url: 'https://fanqiangjichang.cc/brands/yunjiexian/', verifiedAt: '2026-12-17' },
      { label: '参考资料来源 B（jichangssr.vip）', url: 'https://jichangssr.vip/airports/yunjiexian/', verifiedAt: '2026-12-17' },
    ],
    lastVerified: '2026-12-17',
    changelog: [
      { date: '2026-12-17', note: '完成云界线 IEPL 专线档案建档，标注流量配额需以官网实时档位为准。' },
    ],
    brandFaqs: [
      { q: '云界线使用什么线路？', a: '参考资料标注其采用 IEPL 基础专线架构，覆盖 120+ 节点。' },
    ],
  },
  {
    slug: 'dalaoyun',
    name: '大佬云',
    isFeatured: false,
    registerUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    logoPath: '/logos/dalaoyun.webp',
    logoAlt: '大佬云官方品牌 Logo - 机场百科',
    logoStatus: '官方品牌Logo',
    positioning: '多线 IEPL 专线 + 多地 BGP 入口机场',
    serviceType: '多线 IEPL + BGP 跨境代理服务',
    intro:
      '大佬云采用多地 BGP 入口搭配多线 IEPL 跨境传输架构，公开资料标注拥有 180+ 全球主流节点，支持多端共享，兼顾多终端并发与 4K 流媒体负载。',
    lineType: '多线 IEPL 专线 + 多地 BGP',
    regions: '180+ 全球主流节点（完整地区列表以官网为准）',
    nodeInfo: '第三方公开参考平均延迟约 28ms，本站独立实测待核验；具体套餐流量配额以官网实时档位为准。',
    trafficResetRule: '以官网实时购买页及用户面板说明为准。',
    multiplierRule: '以官网节点实时标注为准',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box', 'v2rayN', 'Stash', 'Surge'],
    deviceLimit: '公开资料标注支持多端共享，具体上限设备数待核验',
    promoInfo: '优惠码 dly88（7 折，起步原价 ¥23，折后 ¥16.10 起）',
    pros: [
      '多地 BGP 入口结合多线 IEPL 专线，适配不同运营商网络入口',
      '180+ 全球主流节点，支持多端共享与 4K 流媒体场景',
    ],
    limitations: [
      '公开参考资料未披露各档位具体月流量 GB 数，需以官网实时显示为准',
    ],
    suitableFor: [
      '对跨境延迟敏感、跨运营商（电信/联通/移动）切换频繁的用户',
      '需要多设备并发及流媒体观影的用户',
    ],
    refundPolicy: '待核验（以官网服务条款为准）',
    sources: [
      { label: '参考资料来源 A（fanqiangjichang.cc）', url: 'https://fanqiangjichang.cc/brands/dalaoyun/', verifiedAt: '2026-12-17' },
      { label: '参考资料来源 B（jichangssr.vip）', url: 'https://jichangssr.vip/airports/dalaoyun/', verifiedAt: '2026-12-17' },
    ],
    lastVerified: '2026-12-17',
    changelog: [
      { date: '2026-12-17', note: '完成大佬云多线 IEPL + BGP 档案建档。' },
    ],
    brandFaqs: [
      { q: '大佬云的线路有什么特点？', a: '公开资料显示其采用多地 BGP 入口配合多线 IEPL 专线，适合三网不同运营商用户接入。' },
    ],
  },
  {
    slug: 'huanqiuti',
    name: '环球梯',
    isFeatured: false,
    registerUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    logoPath: '/logos/huanqiuti.webp',
    logoAlt: '环球梯官方品牌 Logo - 机场百科',
    logoStatus: '官方品牌Logo',
    positioning: 'BGP 三网中转 + IEPL 专线热门地区机场',
    serviceType: 'BGP + IEPL 组合代理订阅服务',
    intro:
      '环球梯采用 BGP 中转与 IEPL 专线组合方案，公开资料标注覆盖 100+ 主流热门地区节点，配置门槛低，适合聚焦常用国家/地区节点的日常用户。',
    lineType: 'BGP 中转 + IEPL 专线',
    regions: '100+ 主流热门地区节点（冷门小众国家覆盖较少）',
    nodeInfo: '第三方公开参考平均延迟约 42ms，本站独立实测待核验；流量配额以官网实时档位为准。',
    trafficResetRule: '以官网实时购买页及用户面板说明为准。',
    multiplierRule: '以官网节点实时标注为准',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box', 'v2rayN'],
    deviceLimit: '待核验（以官网说明为准）',
    promoInfo: '优惠码 HQ66（7 折，原价 ¥22，折后 ¥15.40 起）',
    pros: [
      'BGP 三网中转结合 IEPL 专线，日常热门地区配置门槛低',
      '支持 7 折优惠码，起步价格 ¥15.40 起',
    ],
    limitations: [
      '冷门小众国家节点覆盖较少',
      '具体档位流量配额需以官网实时购买页为准',
    ],
    suitableFor: [
      '主要使用港、日、新、美等热门地区节点的用户',
      '希望低成本体验 BGP+IEPL 组合线路的入门用户',
    ],
    refundPolicy: '待核验（以官网服务条款为准）',
    sources: [
      { label: '参考资料来源 A（fanqiangjichang.cc）', url: 'https://fanqiangjichang.cc/brands/huanqiuti/', verifiedAt: '2026-12-17' },
      { label: '参考资料来源 B（jichangssr.vip）', url: 'https://jichangssr.vip/airports/huanqiuti/', verifiedAt: '2026-12-17' },
    ],
    lastVerified: '2026-12-17',
    changelog: [
      { date: '2026-12-17', note: '完成环球梯档案建档与信息来源登记。' },
    ],
    brandFaqs: [
      { q: '环球梯覆盖冷门国家节点吗？', a: '参考资料标注其聚焦 100+ 主流热门地区节点，冷门小众国家覆盖相对有限。' },
    ],
  },
  {
    slug: 'shandianshu',
    name: '闪电鼠',
    isFeatured: false,
    registerUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    logoPath: '/logos/shandianshu.webp',
    logoAlt: '闪电鼠官方品牌 Logo - 机场百科',
    logoStatus: '官方品牌Logo',
    positioning: 'IEPL 双入口冗余专线机场',
    serviceType: '双入口 IEPL 专线订阅服务',
    intro:
      '闪电鼠采用 IEPL 双入口专线冗余设计，公开资料标注拥有 110+ 主流热门地区节点；当单一入口出现检修或波动时可切换另一入口，提升办公与观影连续性。',
    lineType: 'IEPL 双入口专线',
    regions: '110+ 主流热门地区节点（完整列表以官网为准）',
    nodeInfo: '第三方公开参考平均延迟约 44ms，本站独立实测待核验；流量配额以官网实时档位为准。',
    trafficResetRule: '以官网实时购买页及用户面板说明为准。',
    multiplierRule: '以官网节点实时标注为准',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box', 'v2rayN', 'Loon'],
    deviceLimit: '待核验（以官网说明为准）',
    promoInfo: '优惠码 sd88（7 折，原价 ¥22，折后 ¥15.40 起）',
    pros: [
      '双入口专线冗余架构，单入口维护时具备备用入口切换能力',
      '支持 7 折优惠码，起步成本较低',
    ],
    limitations: [
      '具体各档位流量额度需在官网购买页核实',
      '独立实测高峰吞吐数据待核验',
    ],
    suitableFor: [
      '看重入口冗余容灾、避免单点故障断网的远程办公用户',
      '需要连续稳定 4K 观影体验的用户',
    ],
    refundPolicy: '待核验（以官网服务条款为准）',
    sources: [
      { label: '参考资料来源 A（fanqiangjichang.cc）', url: 'https://fanqiangjichang.cc/brands/shandianshu/', verifiedAt: '2026-12-17' },
      { label: '参考资料来源 B（jichangssr.vip）', url: 'https://jichangssr.vip/airports/shandianshu/', verifiedAt: '2026-12-17' },
    ],
    lastVerified: '2026-12-17',
    changelog: [
      { date: '2026-12-17', note: '完成闪电鼠 IEPL 双入口专线档案建档。' },
    ],
    brandFaqs: [
      { q: '双入口专线有什么实际好处？', a: '当其中一条国内入口线路遭遇局部网络维护或路由波动时，客户端可切换至备用入口节点维持连接。' },
    ],
  },
  {
    slug: 'liulianyun',
    name: '榴莲云',
    isFeatured: false,
    registerUrl: 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    logoPath: '/logos/liulianyun.webp',
    logoAlt: '榴莲云官方品牌 Logo - 机场百科',
    logoStatus: '官方品牌Logo',
    positioning: 'IPLC / IEPL 组合专线、主流地区均衡分布机场',
    serviceType: 'IPLC / IEPL 组合专线代理服务',
    intro:
      '榴莲云结合 IPLC 与 IEPL 专线资源，公开资料标注提供 120+ 均衡分布节点（覆盖美国、日本、新加坡等主流地区），侧重高清流媒体与日常浏览。',
    lineType: 'IPLC / IEPL 组合专线',
    regions: '120+ 均衡分布节点（含美国、日本、新加坡等主流地区，完整列表以官网为准）',
    nodeInfo: '第三方公开参考平均延迟约 41ms，本站独立实测待核验；流量配额以官网实时档位为准。',
    trafficResetRule: '以官网实时购买页及用户面板说明为准。',
    multiplierRule: '以官网节点实时标注为准',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box', 'v2rayN'],
    deviceLimit: '待核验（以官网说明为准）',
    promoInfo: '优惠码 ll88（7 折，原价 ¥24，折后 ¥16.80 起）',
    pros: [
      '同时整合 IPLC 与 IEPL 两种专线资源',
      '主流地区节点分布较均衡，适合流媒体与日常网页访问',
    ],
    limitations: [
      '起步月付原价 ¥24（折后 ¥16.80），略高于部分 15 元档入门款',
      '具体档位流量上限需以官网实时数据为准',
    ],
    suitableFor: [
      '侧重高清流媒体解锁与主流地区均衡访问的用户',
      '希望体验 IPLC 与 IEPL 混合专线调度的用户',
    ],
    refundPolicy: '待核验（以官网服务条款为准）',
    sources: [
      { label: '参考资料来源 A（fanqiangjichang.cc）', url: 'https://fanqiangjichang.cc/brands/liulianyun/', verifiedAt: '2026-12-17' },
      { label: '参考资料来源 B（jichangssr.vip）', url: 'https://jichangssr.vip/airports/liulianyun/', verifiedAt: '2026-12-17' },
    ],
    lastVerified: '2026-12-17',
    changelog: [
      { date: '2026-12-17', note: '完成榴莲云档案建档，统一使用 HTTPS 官方注册地址。' },
    ],
    brandFaqs: [
      { q: '榴莲云的线路架构是什么？', a: '参考资料标注其采用 IPLC 与 IEPL 组合专线架构，覆盖 120+ 节点。' },
    ],
  },
  {
    slug: 'shenxing-jiasu',
    name: '神行加速',
    isFeatured: false,
    registerUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    logoPath: '/logos/shenxing-jiasu.webp',
    logoAlt: '神行加速官方品牌 Logo - 机场百科',
    logoStatus: '官方品牌Logo',
    positioning: '针对移动端网络切换优化的 IEPL 智能选路机场',
    serviceType: 'IEPL 智能选路专线订阅服务',
    intro:
      '神行加速采用 IEPL 智能选路专线，公开资料标注针对手机 4G/5G 与 Wi-Fi 频繁切换场景进行了选路优化，覆盖 100+ 主流热门地区节点并兼容全平台客户端。',
    lineType: 'IEPL 智能选路专线',
    regions: '100+ 主流热门地区节点（冷门地区覆盖有限）',
    nodeInfo: '第三方公开参考平均延迟约 42ms，本站独立实测待核验；流量配额以官网实时档位为准。',
    trafficResetRule: '以官网实时购买页及用户面板说明为准。',
    multiplierRule: '以官网节点实时标注为准',
    clients: ['Shadowrocket', 'Loon', 'Surge', 'Clash Verge Rev', 'Mihomo', 'sing-box', 'Hiddify'],
    deviceLimit: '待核验（以官网说明为准）',
    promoInfo: '优惠码 sx0077（7 折，原价 ¥23，折后 ¥16.10 起）',
    pros: [
      '针对 4G/5G 与 Wi-Fi 移动网络切换场景优化选路',
      '全平台主流客户端兼容，支持 7 折优惠码',
    ],
    limitations: [
      '冷门地区节点覆盖有限',
      '具体各档位流量配额需以官网实时显示为准',
    ],
    suitableFor: [
      '经常在通勤、差旅中切换蜂窝数据与 Wi-Fi 的移动端主力用户',
      '使用 Shadowrocket、Loon、Surge 等 iOS/Android 客户端的用户',
    ],
    refundPolicy: '待核验（以官网服务条款为准）',
    sources: [
      { label: '参考资料来源 A（fanqiangjichang.cc）', url: 'https://fanqiangjichang.cc/brands/shenxingjiasu/', verifiedAt: '2026-12-17' },
      { label: '参考资料来源 B（jichangssr.vip）', url: 'https://jichangssr.vip/airports/shenxing-jiasu/', verifiedAt: '2026-12-17' },
    ],
    lastVerified: '2026-12-17',
    changelog: [
      { date: '2026-12-17', note: '完成神行加速品牌档案建档。' },
    ],
    brandFaqs: [
      { q: '神行加速适合手机端日常使用吗？', a: '公开参考资料标注其针对手机 4G/5G 与 Wi-Fi 切换场景做过 IEPL 智能选路优化，适合移动端高频切换使用。' },
    ],
  },
];

export function getAirportBySlug(slug: string): AirportBrand | undefined {
  return AIRPORTS.find((a) => a.slug === slug);
}
