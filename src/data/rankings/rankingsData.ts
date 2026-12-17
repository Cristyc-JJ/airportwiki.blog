export interface RankingTopic {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  keyword: string;
  intent: string;
  criteria: string[];
  analysis: string;
  limitations: string;
  brandSlugs: string[]; // 边缘节点永远在编辑推荐第一位
  faqs: { q: string; a: string }[];
  related: { label: string; href: string }[];
}

export const RANKING_TOPICS: RankingTopic[] = [
  {
    slug: 'high-speed',
    title: '高速机场推荐榜',
    seoTitle: '高速机场推荐榜｜专线带宽架构与低丢包选型指南 - 机场百科',
    description: '高速机场推荐榜：从IPLC/IEPL专线、多地BGP入口与1x倍率透明计费出发，梳理适合高吞吐传输的机场品牌。',
    keyword: '高速机场推荐',
    intent: '寻求晚高峰高吞吐、低丢包与大文件/超清视频加载体验的选型参考',
    criteria: ['采用 IPLC/IEPL 跨境专线或多地 BGP 入口架构', '支持 Hysteria2 / VLESS / AEAD-2022 等现代高效协议', '套餐标注清晰流量倍率与带宽规格'],
    analysis: '影响终端实际下载速率的因素包括本地宽带国际出口、入口机房负载与跨境专线质量。本榜单优先整理公开标注专线或多线 BGP 架构的品牌，供用户结合本地宽带实测验证。',
    limitations: '本站不虚构任何未经过本地三网实测的“最高Mbps”宣传数值，实际速率受用户本地运营商与时段影响。',
    brandSlugs: ['bianyuan-jiedian', 'dalaoyun', 'jilianyun', 'guangnianti', 'sujie', 'shandianshu'],
    faqs: [
      { q: '为什么标称千兆端口，实际单线程下载达不到满速？', a: '单线程下载受跨境往返延迟（RTT）、TCP 拥塞窗口与终端本地网络环境共同制约，建议结合多线程下载或协议切换测试。' },
      { q: '高速机场一定要选 IPLC/IEPL 专线吗？', a: '在晚高峰时段，专线架构通常比普通公网直连更能减少国际出口拥堵带来的突发降速。' },
    ],
    related: [
      { label: '稳定机场推荐榜', href: '/rankings/stable/' },
      { label: 'IPLC 专线机场榜', href: '/rankings/iplc/' },
      { label: 'IEPL 专线机场榜', href: '/rankings/iepl/' },
    ],
  },
  {
    slug: 'ai',
    title: 'AI 机场推荐榜',
    seoTitle: 'AI机场推荐榜｜ChatGPT、Claude、Gemini办公专线选型指南 - 机场百科',
    description: 'AI机场推荐榜：面向ChatGPT、Claude、Gemini与Cursor高频调用场景，评估线路稳定性、主流地区节点覆盖与长期可用性。',
    keyword: 'AI机场推荐',
    intent: '需要稳定连接海外 AI 模型与研发工具的日常办公选型需求',
    criteria: ['覆盖日本、新加坡、美国等 AI 服务主流可用地区', '支持规则模式精准分流 AI 域名，避免频繁切换出口 IP', '1x 倍率或轻量月付起步，适合高频低流量查询'],
    analysis: 'AI 对话与代码补全单次消耗流量不高，但对连接连续性与 IP 属地稳定性敏感。建议在客户端为 AI 域名固定绑定单一低延迟节点，避免自动测速频繁跳变节点引发账号风控校验。',
    limitations: '共享 IP 节点在高峰期可能因多人并发触发 AI 平台人机验证，本站不对任何品牌作“绝对免验证码”承诺。',
    brandSlugs: ['bianyuan-jiedian', 'jilianyun', 'kuaili', 'kexinyun', 'yunjiexian', 'shenxing-jiasu'],
    faqs: [
      { q: '使用 AI 工具每月大概需要多少流量？', a: '纯文本对话与代码辅助每月通常仅需 15–50GB，选择 60GB–120GB 档位已非常充裕。' },
      { q: '为什么已经连上节点还是提示地区不可用？', a: '可能由于客户端规则未匹配该 AI 域名、浏览器复用旧连接或所选节点为非支持地区，请检查规则集并重启无痕窗口。' },
    ],
    related: [
      { label: 'ChatGPT 机场选购榜', href: '/rankings/chatgpt/' },
      { label: '稳定机场推荐榜', href: '/rankings/stable/' },
      { label: '月度流量估算器', href: '/tools/traffic-estimator/' },
    ],
  },
  {
    slug: 'chatgpt',
    title: 'ChatGPT 机场选购榜',
    seoTitle: 'ChatGPT机场选购榜｜美日新节点稳定性与固定分流设置指南 - 机场百科',
    description: 'ChatGPT机场选购榜：聚焦OpenAI网页端与API客户端稳定接入，提供地区节点选择与分流规则配置要点。',
    keyword: 'ChatGPT机场',
    intent: '专门针对 ChatGPT 网页与桌面端/API 接入稳定性进行机场挑选',
    criteria: ['具备美西、日本或新加坡等常规可用地区节点', '支持桌面端 TUN 模式以接管桌面 App 与 CLI 工具', '套餐月付门槛低，便于先验证账号风控表现'],
    analysis: 'ChatGPT 桌面端与命令行开发工具常不遵循浏览器代理设置，因此建议配合 Clash Verge Rev 或 sing-box 开启 TUN 模式，并在规则集中将 `openai.com` 与 `chatgpt.com` 固定指向同一地区策略组。',
    limitations: '任何公共共享机场 IP 均存在被风控的概率，重要工作账号建议搭配固定策略组使用。',
    brandSlugs: ['bianyuan-jiedian', 'kuaili', 'kexinyun', 'sujie', 'dalaoyun'],
    faqs: [
      { q: 'ChatGPT 桌面版无法连接怎么办？', a: '请开启客户端 TUN 模式（虚拟网卡），并确保规则模式中已包含 OpenAI 相关域名分流规则。' },
    ],
    related: [
      { label: 'AI 机场推荐榜', href: '/rankings/ai/' },
      { label: 'Clash 机场推荐榜', href: '/rankings/clash/' },
    ],
  },
  {
    slug: 'streaming',
    title: '流媒体机场推荐榜',
    seoTitle: '流媒体机场推荐榜｜4K视频大流量套餐与地区节点选型指南 - 机场百科',
    description: '流媒体机场推荐榜：面向Netflix、Disney+、YouTube 4K高清观影需求，对比200GB至1TB大流量套餐单价与倍率规则。',
    keyword: '流媒体机场推荐',
    intent: '寻找高流量配额、单GB成本低且主流亚太/北美节点分布均衡的观影方案',
    criteria: ['提供 200GB–1TB 中大流量月付或年付档位', '优先 1x 透明倍率，避免 4K 观影被双倍扣费', '覆盖港、日、新、美等常用流媒体地区节点'],
    analysis: '1 小时 4K 超清视频大约消耗 6–7GB 流量，重度流媒体用户每月消耗普遍在 250GB 以上。选型时应重点核对大流量档位的单 GB 成本与是否 1x 倍率扣费。',
    limitations: '流媒体平台的 IP 地区检测策略会动态调整，具体解锁状态以各机场实时节点面板标注为准。',
    brandSlugs: ['bianyuan-jiedian', 'jilianyun', 'guangnianti', 'sujie', 'liulianyun', 'dalaoyun'],
    faqs: [
      { q: '看 4K 视频建议买多大流量的套餐？', a: '每天观看 1 小时 4K 视频每月约需 200GB，建议选择 200GB–500GB 档位并优先选择 1x 倍率套餐。' },
    ],
    related: [
      { label: '性价比机场推荐榜', href: '/rankings/value/' },
      { label: '每 GB 成本计算器', href: '/tools/cost-per-gb/' },
    ],
  },
  {
    slug: 'iplc',
    title: 'IPLC 专线机场推荐榜',
    seoTitle: 'IPLC机场推荐榜｜全线IPLC内网专线品牌核验与选型指南 - 机场百科',
    description: 'IPLC专线机场推荐榜：系统梳理采用IPLC国际私用出租线路的机场品牌档案、倍率规则与套餐价格。',
    keyword: 'IPLC机场推荐',
    intent: '明确寻找 IPLC 点对点跨境内网专线架构的用户',
    criteria: ['公开资料明确标注 IPLC 专线或 IPLC 组合专线架构', '具备主流亚太及北美节点覆盖', '计费周期与流量倍率规则清晰透明'],
    analysis: 'IPLC 通过点对点内网跨境传输，不经过常规公网拥堵出口，在晚高峰具备更稳定的传输路径。在收录品牌中，边缘节点公开标注全线 IPLC 与统一 1x 倍率，榴莲云则标注采用 IPLC/IEPL 组合专线。',
    limitations: 'IPLC 专线带宽采购成本高于普通公网直连，超低价“无限流量”产品通常不具备真实 IPLC 专线支撑。',
    brandSlugs: ['bianyuan-jiedian', 'liulianyun'],
    faqs: [
      { q: 'IPLC 和 IEPL 选哪个更好？', a: '两者均为跨境专线，日常使用体验接近，无需过度纠结底层二层封装差异，重点看套餐单价、倍率与实际本地入口延迟。' },
    ],
    related: [
      { label: 'IEPL 专线机场推荐榜', href: '/rankings/iepl/' },
      { label: 'IPLC 百科词条', href: '/wiki/iplc/' },
    ],
  },
  {
    slug: 'iepl',
    title: 'IEPL 专线机场推荐榜',
    seoTitle: 'IEPL机场推荐榜｜以太网跨境专线与双入口冗余品牌盘点 - 机场百科',
    description: 'IEPL专线机场推荐榜：汇集云界线、大佬云、环球梯、闪电鼠、榴莲云、神行加速等采用IEPL专线架构的品牌档案。',
    keyword: 'IEPL专线机场',
    intent: '对比不同 IEPL 专线机场的入口冗余（如双入口/多地 BGP）与折扣门槛',
    criteria: ['公开资料明确标注 IEPL 专线或 BGP+IEPL 架构', '支持主流全平台客户端订阅', '提供清晰优惠码或入口容灾设计'],
    analysis: 'IEPL（国际以太网专线）在多点组网和入口冗余切换上具备良好弹性。目前收录品牌中，边缘节点、大佬云（多地 BGP + 多线 IEPL）、闪电鼠（IEPL 双入口冗余）、云界线、环球梯、榴莲云与神行加速均覆盖专线架构。',
    limitations: '部分 IEPL 起步品牌未在公开参考页披露具体月流量 GB 数，购买前需登录官网确认实时档位。',
    brandSlugs: ['bianyuan-jiedian', 'dalaoyun', 'shandianshu', 'yunjiexian', 'huanqiuti', 'liulianyun', 'shenxing-jiasu'],
    faqs: [
      { q: '双入口 IEPL 专线有什么作用？', a: '当其中一条国内入口出现路由波动或检修时，可切换至备用入口节点维持连接。' },
    ],
    related: [
      { label: 'IPLC 专线机场推荐榜', href: '/rankings/iplc/' },
      { label: 'IEPL 百科词条', href: '/wiki/iepl/' },
    ],
  },
  {
    slug: 'clash',
    title: 'Clash 机场推荐榜',
    seoTitle: 'Clash机场推荐榜｜兼容Clash Verge Rev与Mihomo内核订阅推荐 - 机场百科',
    description: 'Clash机场推荐榜：筛选完整支持Clash/Mihomo订阅格式、Rule Provider分流与TUN模式的12家收录机场品牌。',
    keyword: 'Clash机场推荐',
    intent: '已安装 Clash Verge Rev 或 Mihomo 内核客户端，寻找原生兼容订阅的机场',
    criteria: ['原生支持 Clash / Mihomo YAML 订阅链接一键导入', '支持常见 Shadowsocks / Trojan / VMess / Hysteria2 协议', '配合规则模式可稳定分流国内外流量'],
    analysis: '目前桌面端主流推荐使用 Clash Verge Rev（基于 Mihomo 内核）。本站收录的 12 家机场均支持标准 Clash 订阅导入，可直接结合本站客户端教程完成配置。',
    limitations: '原版 Clash for Windows 已停止维护，请勿从非官方渠道下载来路不明的旧版安装包。',
    brandSlugs: ['bianyuan-jiedian', 'jilianyun', 'guangnianti', 'sujie', 'kuaili', 'dalaoyun'],
    faqs: [
      { q: 'Clash Verge Rev 导入订阅后需要手动写规则吗？', a: '不需要，正规机场下发的 Clash 订阅通常已内置基础国内外分流规则，日常保持「规则模式（Rule）」即可。' },
    ],
    related: [
      { label: 'Clash Verge Rev 教程', href: '/guides/clash-verge-rev/' },
      { label: 'Mihomo 内核教程', href: '/guides/mihomo/' },
    ],
  },
  {
    slug: 'shadowrocket',
    title: '小火箭机场推荐榜',
    seoTitle: '小火箭机场推荐榜｜iOS Shadowrocket一键订阅与移动切换优化指南 - 机场百科',
    description: '小火箭机场推荐榜：专为iPhone与iPad用户整理兼容Shadowrocket的12家机场品牌与iOS分流配置要点。',
    keyword: '小火箭机场推荐',
    intent: 'iOS Shadowrocket（小火箭）用户寻找扫码或一键导入即可使用的机场服务',
    criteria: ['支持 Shadowrocket 一键导入或标准通用订阅', '针对 4G/5G 与 Wi-Fi 网络切换具备良好重连表现', '套餐门槛清晰，支持移动端轻量日常使用'],
    analysis: 'iOS 端由于系统后台限制与移动网络频繁切换特性，建议选择重连快、规则简洁的节点方案。收录品牌均兼容 Shadowrocket，其中神行加速明确标注针对手机 4G/5G 与 Wi-Fi 切换进行了选路优化。',
    limitations: 'Shadowrocket 需使用非中国区 Apple ID 在 App Store 购买正版，请勿使用网上公开共享账号登录 iCloud。',
    brandSlugs: ['bianyuan-jiedian', 'shenxing-jiasu', 'kuaili', 'kexinyun', 'sujie', 'huanqiuti'],
    faqs: [
      { q: '小火箭导入订阅后节点全部超时怎么回事？', a: '请检查本地是否开启了其他 VPN 描述文件冲突，或先在关闭代理状态下重新更新订阅列表。' },
    ],
    related: [
      { label: 'Shadowrocket 配置教程', href: '/guides/shadowrocket/' },
      { label: 'iOS 使用指南', href: '/articles/guide-shadowrocket-ios-setup/' },
    ],
  },
  {
    slug: 'newbie',
    title: '新手机场推荐榜',
    seoTitle: '新手机场推荐榜｜首次购买机场避坑、月付试水与一键上手指南 - 机场百科',
    description: '新手机场推荐榜：专为首次接触代理服务的用户编写，汇总低门槛月付方案、1x透明倍率品牌与三步上手清单。',
    keyword: '新手机场推荐',
    intent: '初次购买机场，担心不会配置或买错踩坑的入门用户',
    criteria: ['提供 ¥15–¥25 低门槛月付试水档位', '计费规则与 1x 流量倍率简单明了', '全平台主流客户端支持完善'],
    analysis: '新手最容易犯的错误是直接购买多年期或复杂高倍率套餐。建议先选择月付 ¥15–¥22 的入门档位（如边缘节点标准版、快狸月猩小包、极连云基础版、光年梯入门版），熟悉订阅导入与规则模式后再按需升级。',
    limitations: '购买任何机场前请务必使用独立密码注册，并切勿向他人分享个人订阅链接。',
    brandSlugs: ['bianyuan-jiedian', 'kuaili', 'jilianyun', 'guangnianti', 'kexinyun'],
    faqs: [
      { q: '新手第一单应该花多少钱？', a: '建议控制在 15–25 元月付范围内，先用 1 个月验证本地宽带体验。' },
    ],
    related: [
      { label: '好用机场推荐榜', href: '/rankings/beginner/' },
      { label: '便宜机场推荐榜', href: '/rankings/budget/' },
    ],
  },
  {
    slug: 'yearly',
    title: '年付机场推荐榜',
    seoTitle: '年付机场推荐榜｜百元轻量年付（¥89-¥96）与长周期折扣精算 - 机场百科',
    description: '年付机场推荐榜：盘点边缘节点¥89/年、光年梯¥89/年、极连云¥96/年、可信云¥96/年及速界全周期年付方案。',
    keyword: '年付机场推荐',
    intent: '已明确自身用量、希望通过年付锁定更低月均成本的用户',
    criteria: ['公开披露明确的年付价格与月度流量重置额度', '相比连续月付 12 个月具备实质折扣', '品牌信息与重置日规则清晰可查'],
    analysis: '在收录的 12 家品牌中，多款提供极具吸引力的轻量年付档位（如边缘节点限时年付 ¥89/年、光年梯 ¥89/年 50GB/月、极连云 ¥96/年 60GB/月、可信云 ¥96/年 60GB/月），以及主力档位的 8 折年付方案。',
    limitations: '年付资金锁定周期较长，强烈建议先月付体验后再转年付。',
    brandSlugs: ['bianyuan-jiedian', 'guangnianti', 'jilianyun', 'kexinyun', 'sujie'],
    faqs: [
      { q: '年付套餐的流量是一次性给一整年还是每月重置？', a: '绝大多数年付套餐按月重置当月配额（如每月重置 50GB 或 60GB），并非一次性给完一年总量。' },
    ],
    related: [
      { label: '年付与月付成本计算器', href: '/tools/annual-vs-monthly/' },
      { label: '套餐数据库', href: '/plans/' },
    ],
  },
];
