---
title: "gRPC 传输方式是什么？技术原理、用途与实际影响全解 - 机场百科"
term: "gRPC 传输方式"
description: "gRPC 是基于 HTTP/2 协议构建的高性能远程过程调用框架，利用 HTTP/2 的二进制分帧与多路复用特性传输代理数据流。"
group: "protocol"
groupLabel: "网络协议"
updatedAt: "2026-12-17"
relatedTerms: ['websocket', 'tls', 'vless']
---

## 一、核心定义

gRPC 是基于 HTTP/2 协议构建的高性能远程过程调用框架，利用 HTTP/2 的二进制分帧与多路复用特性传输代理数据流。

## 二、技术原理与工作机制

相比基于 HTTP/1.1 的 WebSocket，gRPC 可以在单条 TLS 连接上并发复用多个子流，减少高并发网页加载时的排队与连接建立开销，且同样支持部分 CDN 穿透。

## 三、工程限制与实际使用影响

部分老旧反向代理或中间设备对 HTTP/2 长流存在超时回收机制，配置时需合理设置心跳保活参数。
