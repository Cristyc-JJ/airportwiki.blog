---
title: "GeoIP 与 GeoSite 数据库是什么？技术原理、用途与实际影响全解 - 机场百科"
term: "GeoIP 与 GeoSite 数据库"
description: "GeoIP（地理 IP 段数据库）与 GeoSite（站点域名分类库）是客户端实现自动化“国内直连、海外代理”的核心基础字典。"
group: "usage"
groupLabel: "使用与套餐"
updatedAt: "2026-12-17"
relatedTerms: ['ruleset', 'rule-mode', 'dns']
---

## 一、核心定义

GeoIP（地理 IP 段数据库）与 GeoSite（站点域名分类库）是客户端实现自动化“国内直连、海外代理”的核心基础字典。

## 二、技术原理与工作机制

当客户端收到一个请求时，会先比对 GeoSite 域名表（如 `geosite:cn`），若未命中再由 DNS 解析出 IP 并比对 GeoIP（如 `geoip:cn`），以此决定是否直连。

## 三、工程限制与实际使用影响

如果客户端长期未更新 GeoIP/GeoSite 数据库，新注册的国内 CDN 域名或变更的 IP 段可能被误判走代理，导致国内访问变慢。
