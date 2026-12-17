---
title: "订阅转换是什么？技术原理、用途与实际影响全解 - 机场百科"
term: "订阅转换"
description: "订阅转换指将机场下发的某一种格式节点列表（如通用 Base64 或 SS/VMess 链接）解析并重新组装为特定客户端（如 Clash YAML、sing-box JSON 或 Surge 配置）的过程。"
group: "usage"
groupLabel: "使用与套餐"
updatedAt: "2026-12-17"
relatedTerms: ['airport-subscription', 'ruleset', 'geosite-geoip']
---

## 一、核心定义

订阅转换指将机场下发的某一种格式节点列表（如通用 Base64 或 SS/VMess 链接）解析并重新组装为特定客户端（如 Clash YAML、sing-box JSON 或 Surge 配置）的过程。

## 二、技术原理与工作机制

当某个小众客户端不被机场后台原生支持时，可通过订阅转换挂载自定义分流规则集。

## 三、工程限制与实际使用影响

安全提示：将原始订阅 URL 提交给陌生的第三方公开在线转换网站存在凭证泄露风险；应优先使用客户端原生支持的订阅格式，或使用本地离线转换逻辑。
