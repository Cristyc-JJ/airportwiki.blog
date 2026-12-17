---
title: "WebSocket（WS）传输是什么？技术原理、用途与实际影响全解 - 机场百科"
term: "WebSocket（WS）传输"
description: "WebSocket 是一种基于 HTTP/1.1 Upgrade 握手建立的全双工长连接协议，常用于将 VMess 或 VLESS 流量伪装成正常的网页长连接。"
group: "protocol"
groupLabel: "网络协议"
updatedAt: "2026-12-17"
relatedTerms: ['grpc', 'vmess', 'tls']
---

## 一、核心定义

WebSocket 是一种基于 HTTP/1.1 Upgrade 握手建立的全双工长连接协议，常用于将 VMess 或 VLESS 流量伪装成正常的网页长连接。

## 二、技术原理与工作机制

WS 的最大工程价值在于能够完美穿透 Cloudflare 等标准 CDN（内容分发网络），当某台落地服务器 IP 被阻断时，可通过 CDN 边缘节点进行中转急救。

## 三、工程限制与实际使用影响

代价是 HTTP/WS 协议头较重，且经过 CDN 中转后会引入额外一跳延迟与潜在速率波动，在正常专线环境下已很少作为首选。
