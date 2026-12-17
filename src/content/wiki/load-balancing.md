---
title: "机场负载均衡是什么？技术原理、用途与实际影响全解 - 机场百科"
term: "机场负载均衡"
description: "负载均衡（Load Balancing）指通过 DNS 轮询、多入口网关或客户端策略组（如 URL-Test / Load-Balance）将大量用户请求分散到多台后端服务器上。"
group: "line"
groupLabel: "网络线路"
updatedAt: "2026-12-17"
relatedTerms: ['bgp', 'ingress-egress', 'bandwidth']
---

## 一、核心定义

负载均衡（Load Balancing）指通过 DNS 轮询、多入口网关或客户端策略组（如 URL-Test / Load-Balance）将大量用户请求分散到多台后端服务器上。

## 二、技术原理与工作机制

如果所有用户都挤在同一台单一入口服务器上，晚高峰很容易触发单机 CPU 满载或网卡瓶颈；合理分摊负载可保持单用户可用带宽稳定。

## 三、工程限制与实际使用影响

在客户端侧使用固定均衡（Round-Robin）时需注意：若同一会话频繁切换不同出口 IP，可能触发需要 IP 一致性的登录态校验。
