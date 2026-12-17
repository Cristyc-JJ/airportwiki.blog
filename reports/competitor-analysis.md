# 竞品研究与搜索策略分析报告

> 研究时间：2026-12-17  
> 目标站点：`https://airportwiki.blog`（机场百科）  
> 说明：本报告仅基于实际可抓取页面返回的 HTML 结构、标题、元标签、导航、结构化数据、Sitemap 与 Robots.txt 分析，未读取或无法访问的内容均已明确标注，绝不虚构任何数据。

---

## 一、调研对象与可访问性核查

| 站点 / 页面 | 角色 | HTTP 状态 | HTML 长度 | 结构化数据 (JSON-LD) | Robots.txt | Sitemap |
|---|---|---:|---:|---|---|---|
| `https://jichangn.com/` | 重点研究竞品 | 200 | 597,515 B | `Organization`, `WebSite`, `ItemList`, `FAQPage` | 允许全部，显式白名单 GPTBot 等 AI 爬虫 | `sitemapindex`（891 B） |
| `https://dailijichang.blog/daohang/2027-jichang-tuijian/` | 辅助研究（年度专题） | 200 | — | `BreadcrumbList`, `Article`, `FAQPage` | 屏蔽 `/r/` 跳转路径，显式允许 bingbot / GPTBot | `sitemap.xml`（4,695 B） |
| `https://yp7.net/posts/jichang/` | 辅助研究（长文测评） | 200 | — | `Organization`, `Person`, `WebSite`, `CollectionPage`, `BreadcrumbList`, `ItemList` | 允许全部 | `sitemap.xml`（15,204 B，含 XSL 样式） |
| `https://fanqiangjichang.cc/` | 品牌资料参考 | 200 | — | `Organization`, `WebSite`, `Article` | 屏蔽 `/404` 与预览路径 | `sitemap.xml`（8,688 B） |
| `https://jichangssr.vip/` | 品牌资料参考 | 200 | — | `Organization`, `WebSite`, `FAQPage` | 屏蔽 `/404` | `sitemap.xml`（12,755 B） |

---

## 二、16项维度深度拆解

### 1. 首页内容结构
- **`jichangn.com`**：超长单页聚合门户（约 597KB），包含快速选购工具入口、人群预算与单 GB 价格速查表、标杆机场深度评测、晚高峰测速图库、按场景分类匹配（AI/流媒体/学生党/外贸）、四大骨干线路拓扑、三大运营商矩阵、核心指标横向大表、防骗指南、品牌档案追踪、客户端导入、故障排查与入门指南。
- **`fanqiangjichang.cc`**：围绕 12 家品牌的评测汇总首页，突出主推品牌、套餐价格对比表格、支付核对清单与合规声明。
- **`jichangssr.vip`**：偏专题门户，首页直接串联推荐榜、套餐库、品牌库与深度文章入口。
- **对本站在设计上的启示**：`airportwiki.blog` 定位为“现代网络百科全书”，不应做成 600KB 堆砌式单页，而应采用**三栏百科阅读布局 + 18 个差异化功能模块**的首页信息架构，把深度内容拆解到独立专题页、品牌档案页、百科词条与交互工具中，保持首页清晰可读、LCP < 2.5s。

### 2. 网站完整导航结构
- 竞品普遍采用“顶栏核心分类 + 下拉场景榜单/品牌库”。例如 `jichangn.com` 顶栏涵盖：首页、机场推荐（`/airports/`）、机场推荐榜（`/rankings/` 下设 19 个场景子榜）、机场品牌库（`/brands/`）。
- **`airportwiki.blog` 规划**：桌面端采用左侧固定/吸附式百科一级导航（12 个一级分类，各自拥有真实父页面及子页面层级），顶栏保留核心入口与全站搜索，移动端收起为抽屉菜单。

### 3. 核心关键词与长尾关键词布局
- **核心词**：`机场推荐`（首页主承接）。
- **年度词**：`2027机场推荐`、`2026机场推荐`（由独立年度专题页承接，不与首页抢词）。
- **需求长尾词**：`稳定机场推荐`、`便宜机场推荐`、`高速机场推荐`、`靠谱机场推荐`、`性价比机场推荐`、`机场推荐榜`、`机场品牌`、`机场套餐对比`、`IPLC/IEPL专线`、`Clash订阅教程`、`机场跑路风险`。

### 4. Title / Description / H1 / H2 / H3 布局规律
- 竞品首页 Title 普遍包含核心词 + 年份 + 场景词（如 `机场推荐 2026｜...`），H1 全页唯一且紧扣 Title 主题，H2 划分核心功能模块，H3 承载具体品牌名称与细分场景。
- 本站严格执行：每页唯一 H1、唯一 Title、唯一 Meta Description、规范 H2→H3 层级，绝不出现无 H1 页面或标题重复。

### 5. 分类榜单架构
- `jichangn.com` 使用 `/rankings/<scenario>/` 结构拆分 AI、流媒体、游戏低延迟、便宜性价比、按量付费、IPLC/IEPL 专线、老牌稳定、原生住宅 IP 等场景榜单。
- 本站将在 `/rankings/` 下建立对应独立场景榜单页面，且**严禁将商业展示顺序冒充经过验证的性能排名**，所有筛选维度均基于可核验的套餐参数、线路标注与使用场景。

### 6. 品牌独立页面 (`/airports/<slug>/`)
- `fanqiangjichang.cc` 使用 `/brands/<slug>/`，`jichangssr.vip` 使用 `/airports/<slug>/`。
- 本站采用 `/airports/<slug>/`，为 12 家品牌建立统一口径的完整档案（定位、套餐矩阵、线路与地区、客户端兼容、优惠与限制、售后/退款、品牌专属 FAQ、来源与核验时间、变更记录），缺失字段一律标注为`待核验`。

### 7. 年度机场推荐专题
- `dailijichang.blog` 采用 `/daohang/2027-jichang-tuijian/` 独立承接 2027 年度搜索意图。
- 本站设立 `/annual/2027/`（2027 机场推荐终极指南）与 `/annual/2026/`（2026 机场年度回顾），明确区分“已发生资料回顾”与“2027 选型前瞻”，绝不虚构 2027 年未发生的测试数据。

### 8. 套餐信息体系
- 竞品普遍按“月付 / 年付 / 一次性（按量不限时）”展示流量、单 GB 成本与设备限制。
- 本站建立统一数据源 `src/data/plans/`，严格分类月付、年付、一次性付费（及真实存在的季度/半年付），同时保留多源信息冲突时的来源与核验时间记录。

### 9. 文章专题布局
- `yp7.net` 采用长篇结构化评测文章 + 目录跳转 + 风险评估，具备良好的阅读留存与 AI 引用友好性。
- 本站建设 120 篇原创文章（含 12 篇支柱旗舰长文 + 8 大分类专题），每篇均配备独立右侧目录、面包屑、更新时间、来源声明与关联内链。

### 10. FAQ 内容策略
- `jichangn.com`、`dailijichang.blog`、`jichangssr.vip` 均在页面部署 `FAQPage` 结构化数据与可见问答区，覆盖新手购买、订阅失败、协议区别、流量倍率与售后问题。
- 本站建立 300 条去重高价值 FAQ 数据库（`src/data/faqs/`），按主题分流至首页、品牌页、工具页与 FAQ 百科总库，确保 `FAQPage` JSON-LD 与可见内容 100% 一致。

### 11. 内链结构
- 竞品通过“首页 → 榜单 → 品牌页 → 教程/百科”形成闭环。
- 本站构建清晰主题集群：首页 → 年度推荐 → 分类榜单 → 品牌档案 → 套餐对比/交互工具 → 客户端教程 → 网络百科 → FAQ，杜绝孤立页面和关键词堆砌锚文本。

### 12. 页面 URL 结构
- 本站采用语义化、扁平且层级清晰的静态 URL：
  - `/`（首页：机场推荐）
  - `/annual/2027/`、`/annual/2026/`
  - `/rankings/` 及 `/rankings/<category>/`
  - `/airports/` 及 `/airports/<slug>/`
  - `/plans/`（套餐数据库）
  - `/compare/`（机场对比中心）
  - `/wiki/` 及 `/wiki/<slug>/`（60 词条）
  - `/guides/` 及 `/guides/<slug>/`（客户端与使用教程）
  - `/articles/` 及 `/articles/<slug>/`（深度文章与故障排查）
  - `/tools/` 及 `/tools/<tool>/`（8 个实用交互工具）
  - `/faq/`、`/changelog/`、`/about/`、`/privacy/`、`/terms/`、`/disclaimer/`、`/corrections/`、`/sitemap/`

### 13. 品牌 Logo 与资料来源
- 经核查 `fanqiangjichang.cc` 与 `jichangssr.vip`，部分品牌未提供公开可免费商用授权的官方独立矢量 Logo 文件。
- 本站遵循严格版权与真实性规范：**不盗用竞品页面图片，不将随机图形冒充官方 Logo**；在获得官方授权矢量 Logo 前，统一使用明确标注的“临时品牌文字徽标（SVG）”本地化存储于 `public/logos/`，并在 `reports/logo-sources.md` 登记待补充官方 Logo 清单。

### 14. 结构化数据 (JSON-LD)
- 竞品广泛使用 `Organization`、`WebSite`、`WebPage`、`BreadcrumbList`、`Article`、`CollectionPage`、`ItemList`、`FAQPage`。
- 本站按页面真实类型精准输出上述 Schema，**严禁虚构 `Product`、`Review`、`AggregateRating` 及虚假星级评分**。

### 15. Sitemap 与 Robots 配置
- 竞品普遍在 `robots.txt` 中明确允许 `bingbot` 与 AI 爬虫（如 `GPTBot`、`PerplexityBot`、`ClaudeBot`）抓取正文，同时屏蔽 `/404` 或跳转路径，并提交标准 XML Sitemap。
- 本站输出规范的 `robots.txt`、自动生成的 XML Sitemap（仅含 Canonical URL）、HTML Sitemap (`/sitemap/`)、RSS (`/rss.xml`) 及按需触发的 IndexNow 提交脚本。

### 16. 用户选购与转化路径
- 竞品转化路径为：搜索痛点进入（便宜/稳定/AI/流媒体）→ 快速对号入座 → 查看品牌档案与套餐单价 → 点击官方注册入口。
- 本站在不捏造测速排名、不误导用户的前提下，通过“核心推荐（边缘节点）+ 需求筛选器 + 套餐单价计算器 + 透明品牌档案 + 官方注册直达入口”完成高效、可信赖的选购闭环。
