---
title: "Hysteria2 协议是什么？技术原理、用途与实际影响全解 - 机场百科"
term: "Hysteria2 协议"
description: "Hysteria2 是基于 UDP QUIC 传输层打造的现代代理协议，引入了针对高丢包、高延迟弱网环境设计的 Brutal 激进拥塞控制算法。"
group: "protocol"
groupLabel: "网络协议"
updatedAt: "2026-12-17"
relatedTerms: ['quic', 'tuic', 'packet-loss']
---

## 一、核心定义

Hysteria2 是基于 UDP QUIC 传输层打造的现代代理协议，引入了针对高丢包、高延迟弱网环境设计的 Brutal 激进拥塞控制算法。

## 二、技术原理与工作机制

与传统 TCP 遇到丢包就将发送速率减半的保守策略不同，Brutal 算法依据用户配置的预期带宽强行维持发送速率并快速重传丢失分片，从而在跨国弱网上榨取更高吞吐。

## 三、工程限制与实际使用影响

局限在于部分校园网、企业内网或运营商骨干网会对高频 UDP 流量进行严格 QOS 限速甚至直接阻断，此时需切换回基于 TCP/TLS 的协议。
