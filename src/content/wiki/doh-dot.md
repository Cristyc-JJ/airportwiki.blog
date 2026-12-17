---
title: "DoH / DoT 加密 DNS是什么？技术原理、用途与实际影响全解 - 机场百科"
term: "DoH / DoT 加密 DNS"
description: "DoH（DNS over HTTPS，端口 443）与 DoT（DNS over TLS，端口 853）是将传统明文 DNS 查询封装在 TLS 加密通道中的安全协议。"
group: "protocol"
groupLabel: "网络协议"
updatedAt: "2026-12-17"
relatedTerms: ['dns', 'rule-mode', 'subscription-failed']
---

## 一、核心定义

DoH（DNS over HTTPS，端口 443）与 DoT（DNS over TLS，端口 853）是将传统明文 DNS 查询封装在 TLS 加密通道中的安全协议。

## 二、技术原理与工作机制

通过加密传输，本地网络中间设备无法窥探或篡改你的 DNS 查询报文，有效防止了本地宽带 DNS 劫持与广告注入。

## 三、工程限制与实际使用影响

使用代理客户端时需注意：若浏览器自身单独开启了 DoH 并直连海外 DoH 服务器，可能会绕过客户端的本地域名分流规则。
