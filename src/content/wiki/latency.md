---
title: "网络延迟（Latency / RTT）是什么？技术原理、用途与实际影响全解 - 机场百科"
term: "网络延迟（Latency / RTT）"
description: "网络延迟通常指数据包从客户端发出到目标服务器并收到响应所需的往返时间（Round-Trip Time, RTT），单位为毫秒（ms）。"
group: "line"
groupLabel: "网络线路"
updatedAt: "2026-12-17"
relatedTerms: ['jitter', 'packet-loss', 'iplc']
---

## 一、核心定义

网络延迟通常指数据包从客户端发出到目标服务器并收到响应所需的往返时间（Round-Trip Time, RTT），单位为毫秒（ms）。

## 二、技术原理与工作机制

光纤中光速约为 200,000 km/s（真空光速的 2/3）。因此仅物理传播就决定了中国大陆到香港通常为 15–40ms，到日本约 40–70ms，到美国西海岸约 130–170ms。

## 三、工程限制与实际使用影响

只要链路不发生严重拥塞，日常网页打开对 40ms 与 80ms 差异感知有限；真正影响操作手感的是延迟波动（抖动）与 TLS 握手往返次数。
