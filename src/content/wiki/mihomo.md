---
title: "Mihomo 内核是什么？技术原理、用途与实际影响全解 - 机场百科"
term: "Mihomo 内核"
description: "Mihomo（原名 Clash.Meta）是目前活跃维护的开源 Go 语言代理核心，完整继承并扩展了 Clash YAML 配置语法体系。"
group: "client"
groupLabel: "客户端"
updatedAt: "2026-12-17"
relatedTerms: ['clash-verge-rev', 'stash', 'sing-box']
---

## 一、核心定义

Mihomo（原名 Clash.Meta）是目前活跃维护的开源 Go 语言代理核心，完整继承并扩展了 Clash YAML 配置语法体系。

## 二、技术原理与工作机制

相比早期停更的原版 Clash 内核，Mihomo 补充了 Hysteria2、TUIC、VLESS + Reality、Sniffer 域名嗅探、Rule-Provider 远程规则集以及增强型 Fake-IP DNS 引擎。

## 三、工程限制与实际使用影响

Clash Verge Rev、FlClash、Mihomo Party 等主流图形客户端底层均直接驱动 Mihomo 内核运行。
