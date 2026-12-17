---
title: "Shadowsocks（SS）协议是什么？技术原理、用途与实际影响全解 - 机场百科"
term: "Shadowsocks（SS）协议"
description: "Shadowsocks 是一种基于 SOCKS5 衍生设计的轻量级加密流代理协议，早期以极低的加解密 CPU 开销和简洁的帧结构著称。"
group: "protocol"
groupLabel: "网络协议"
updatedAt: "2026-12-17"
relatedTerms: ['trojan', 'vmess', 'tls']
---

## 一、核心定义

Shadowsocks 是一种基于 SOCKS5 衍生设计的轻量级加密流代理协议，早期以极低的加解密 CPU 开销和简洁的帧结构著称。

## 二、技术原理与工作机制

现代规范主要采用 AEAD（如 `aes-128-gcm`、`chacha20-ietf-poly1305`）及改进后的 AEAD-2022 加密套件，加入了时间戳校验以防御重放攻击与主动探测。

## 三、工程限制与实际使用影响

在公网裸连环境下传统 SS 特征较易被识别，但在 IPLC/IEPL 内网专线传输中，Shadowsocks 凭借极低的协议头开销与零多余 TLS 握手延迟，依然被广泛采用。
