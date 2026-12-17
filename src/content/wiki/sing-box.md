---
title: "sing-box 通用代理平台是什么？技术原理、用途与实际影响全解 - 机场百科"
term: "sing-box 通用代理平台"
description: "sing-box 是使用 Go 语言编写的新一代通用代理平台，旨在用一套统一、高度模块化的 JSON 配置架构覆盖全平台（Android、iOS、macOS、Windows、Linux）。"
group: "client"
groupLabel: "客户端"
updatedAt: "2026-12-17"
relatedTerms: ['mihomo', 'hiddify', 'tun-mode']
---

## 一、核心定义

sing-box 是使用 Go 语言编写的新一代通用代理平台，旨在用一套统一、高度模块化的 JSON 配置架构覆盖全平台（Android、iOS、macOS、Windows、Linux）。

## 二、技术原理与工作机制

sing-box 从零设计了高性能路由规则引擎与原生 TUN 栈，支持包含 Hysteria2、TUIC、VLESS Reality、WireGuard 在内的全部现代协议，内存控制尤为出色。

## 三、工程限制与实际使用影响

除官方命令行与 Apple/Android 独立应用外，Hiddify、NekoBox 及新版 v2rayN 均支持以 sing-box 作为底层核心。
