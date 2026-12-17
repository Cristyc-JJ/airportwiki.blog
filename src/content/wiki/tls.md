---
title: "TLS 传输层安全协议是什么？技术原理、用途与实际影响全解 - 机场百科"
term: "TLS 传输层安全协议"
description: "TLS（Transport Layer Security）是互联网上保护 HTTPS 网页与各类加密通信的基石协议，当前现代标准为 TLS 1.3（RFC 8446）。"
group: "protocol"
groupLabel: "网络协议"
updatedAt: "2026-12-17"
relatedTerms: ['trojan', 'vless', 'reality']
---

## 一、核心定义

TLS（Transport Layer Security）是互联网上保护 HTTPS 网页与各类加密通信的基石协议，当前现代标准为 TLS 1.3（RFC 8446）。

## 二、技术原理与工作机制

TLS 1.3 将握手往返次数从 TLS 1.2 的 2-RTT 缩减至 1-RTT，并加密了证书等握手元数据，同时提供前向安全性（PFS）。

## 三、工程限制与实际使用影响

在代理协议栈中，Trojan、VLESS 与 WebSocket+TLS 均依赖 TLS 提供加密与防窃听；同时客户端必须保持系统时间准确，否则证书有效期校验会失败。
