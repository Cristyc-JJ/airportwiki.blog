---
title: "DNS 域名解析与防污染是什么？技术原理、用途与实际影响全解 - 机场百科"
term: "DNS 域名解析与防污染"
description: "DNS（Domain Name System）负责将人类可读的域名（如 `airportwiki.blog`）翻译为机器通信所需的 IPv4/IPv6 地址。"
group: "protocol"
groupLabel: "网络协议"
updatedAt: "2026-12-17"
relatedTerms: ['doh-dot', 'rule-mode', 'subscription-failed']
---

## 一、核心定义

DNS（Domain Name System）负责将人类可读的域名（如 `airportwiki.blog`）翻译为机器通信所需的 IPv4/IPv6 地址。

## 二、技术原理与工作机制

在明文 UDP 53 端口进行查询时，DNS 请求极易遭遇本地 ISP 劫持或虚假应答（DNS 污染），导致域名解析出错误 IP 或无法分流。

## 三、工程限制与实际使用影响

现代代理客户端通常内置独立的分流 DNS 模块：国内域名交由国内加密/可信 DNS 解析实现就近直连，境外域名则交由代理通道或远端节点解析，彻底避免 DNS 泄漏与误判。
