---
title: "Trojan 协议是什么？技术原理、用途与实际影响全解 - 机场百科"
term: "Trojan 协议"
description: "Trojan 协议的核心设计思想是不试图创造“看不见的加密特征”，而是直接运行在标准的 HTTPS（TLS 1.2/1.3）通道之上。"
group: "protocol"
groupLabel: "网络协议"
updatedAt: "2026-12-17"
relatedTerms: ['tls', 'vless', 'shadowsocks']
---

## 一、核心定义

Trojan 协议的核心设计思想是不试图创造“看不见的加密特征”，而是直接运行在标准的 HTTPS（TLS 1.2/1.3）通道之上。

## 二、技术原理与工作机制

客户端连接时先完成标准 TLS 握手，随后在首包附带 SHA224 哈希密码；若认证通过则转发代理流量，若遭到外部主动探测且密码错误，服务端会将其直接回落（Fallback）到真实的 Nginx 网页服务。

## 三、工程限制与实际使用影响

凭借高度贴合正常 HTTPS 网页流量的外在特征与优异的跨平台兼容性，Trojan 成为当前最稳健的通用协议之一。
