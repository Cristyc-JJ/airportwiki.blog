---
title: "QUIC 传输协议是什么？技术原理、用途与实际影响全解 - 机场百科"
term: "QUIC 传输协议"
description: "QUIC（Quick UDP Internet Connections，RFC 9000）是由 Google 提出并被 IETF 标准化的新一代基于 UDP 的通用传输层协议，同时也是 HTTP/3 的底层载体。"
group: "protocol"
groupLabel: "网络协议"
updatedAt: "2026-12-17"
relatedTerms: ['hysteria2', 'tuic', 'jitter']
---

## 一、核心定义

QUIC（Quick UDP Internet Connections，RFC 9000）是由 Google 提出并被 IETF 标准化的新一代基于 UDP 的通用传输层协议，同时也是 HTTP/3 的底层载体。

## 二、技术原理与工作机制

QUIC 将传输控制与 TLS 1.3 加密深度整合，在一个 UDP 连接内支持多个独立数据流并发，任一数据流丢包不会阻塞其他流的交付（解决 TCP 队头阻塞），且支持连接迁移（Connection ID）。

## 三、工程限制与实际使用影响

对机场用户而言，基于 QUIC 的协议在手机从 Wi-Fi 切换至 5G 时不易断流，但受限于部分网络对 UDP 的限速策略。
