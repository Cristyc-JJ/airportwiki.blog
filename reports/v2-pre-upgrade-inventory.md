# V2.0 升级前资产与 URL 清单

> 审计时间：2026-12-17  
> 恢复节点：`v1.0-pre-upgrade`

## 1. 已有核心资产统计
- 收录机场品牌：12 家（边缘节点为唯一重点推荐，保留全部 12 家原始注册链接）
- 品牌官方 Logo：12 个 WebP 文件（`public/logos/*.webp`）
- 套餐数据库条目：35 条（`src/data/plans/plans.ts`）
- 已有原创文章：120 篇（`src/content/articles/*.md`）
- 网络技术百科词条：60 个（`src/content/wiki/*.md`）
- 客户端配置指南：9 篇（`src/content/guides/*.md`）
- FAQ 问答：300 条（`src/data/faqs/faqs.ts`）
- 实用交互工具：8 款（`src/pages/tools/*.astro`）
- 构建静态 HTML 页面数：236 页

## 2. 已有核心保留 URL（升级中不得删除或破坏）
- `/`、`/annual/`、`/annual/2027/`、`/annual/2026/`
- `/rankings/`、`/rankings/stable/`、`/rankings/budget/`、`/rankings/value/`、`/rankings/beginner/`
- `/airports/` 及 `/airports/<slug>/`（12 家）
- `/plans/`、`/compare/`、`/wiki/`（60 词条）、`/guides/`（9 篇）、`/articles/`（120 篇）
- `/tools/`（8 款工具）、`/troubleshooting/`、`/faq/`、`/search/`、`/sitemap/`、`/rss.xml`
- `/about/`、`/privacy/`、`/terms/`、`/disclaimer/`、`/corrections/`、`/changelog/`
