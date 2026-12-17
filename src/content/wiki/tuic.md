---
title: "TUIC 协议是什么？技术原理、用途与实际影响全解 - 机场百科"
term: "TUIC 协议"
description: "TUIC 是一款基于 QUIC 协议实现的代理方案，核心目标是把传输延迟与握手开销压至最低。"
group: "protocol"
groupLabel: "网络协议"
updatedAt: "2026-12-17"
relatedTerms: ['hysteria2', 'quic', 'vless']
---

## 一、核心定义

TUIC 是一款基于 QUIC 协议实现的代理方案，核心目标是把传输延迟与握手开销压至最低。

## 二、技术原理与工作机制

借助 QUIC 原生的多路复用与 0-RTT（零往返时间）快速重连特性，TUIC 避免了每次新建网页连接都重新执行 TCP 三次握手与 TLS 握手的耗时，并避免了单连接丢包引发的队头阻塞。

## 三、工程限制与实际使用影响

与 Hysteria2 类似，TUIC 同样依赖 UDP 通道可达性，适合移动 4G/5G 网络切换或高并发网页加载场景。
