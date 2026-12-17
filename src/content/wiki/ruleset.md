---
title: "分流规则集（Rule Provider）是什么？技术原理、用途与实际影响全解 - 机场百科"
term: "分流规则集（Rule Provider）"
description: "分流规则集（Rule Provider）是将特定业务或平台的域名与 IP 列表（如 OpenAI/AI 服务、Netflix 流媒体、国内直连列表）拆分托管为独立外部规则文件的机制。"
group: "usage"
groupLabel: "使用与套餐"
updatedAt: "2026-12-17"
relatedTerms: ['rule-mode', 'geosite-geoip', 'subscription-convert']
---

## 一、核心定义

分流规则集（Rule Provider）是将特定业务或平台的域名与 IP 列表（如 OpenAI/AI 服务、Netflix 流媒体、国内直连列表）拆分托管为独立外部规则文件的机制。

## 二、技术原理与工作机制

通过引用动态维护的 Rule Provider，用户无需每次手动修改整份主配置文件，客户端可按设定周期自动同步最新域名表，精准将 AI 工具、流媒体或学术网站指向特定地区策略组。

## 三、工程限制与实际使用影响

配置外部规则集时建议设置合理的更新间隔（如 86400 秒），并确保规则下载地址在本地可正常拉取。
