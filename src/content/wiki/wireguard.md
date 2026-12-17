---
title: "WireGuard 协议是什么？技术原理、用途与实际影响全解 - 机场百科"
term: "WireGuard 协议"
description: "WireGuard 是一种运行在三层网络层（IP 层）的现代开源 VPN 隧道协议，采用 Noise 协议框架与 ChaCha20-Poly1305、Curve25519 等精简密码学原语。"
group: "protocol"
groupLabel: "网络协议"
updatedAt: "2026-12-17"
relatedTerms: ['tun-mode', 'ipv4', 'ipv6']
---

## 一、核心定义

WireGuard 是一种运行在三层网络层（IP 层）的现代开源 VPN 隧道协议，采用 Noise 协议框架与 ChaCha20-Poly1305、Curve25519 等精简密码学原语。

## 二、技术原理与工作机制

由于代码库极简（仅数千行）且可直接运行在 Linux 内核态，WireGuard 具备极高的吞吐性能与极低的漫游重连延迟。

## 三、工程限制与实际使用影响

但 WireGuard 的固定 UDP 报文格式不具备伪装能力，在公网跨境直连极易被识别阻断，通常仅用于内网组网、合规企业 VPN 或作为底层落地链路。
