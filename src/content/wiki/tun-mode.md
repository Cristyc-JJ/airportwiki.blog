---
title: "TUN 模式（虚拟网卡）是什么？技术原理、用途与实际影响全解 - 机场百科"
term: "TUN 模式（虚拟网卡）"
description: "TUN 模式通过在操作系统网络栈中创建一个三层虚拟网卡接口（Virtual NIC）并接管系统路由表，直接拦截流经系统的 IP 数据包。"
group: "usage"
groupLabel: "使用与套餐"
updatedAt: "2026-12-17"
relatedTerms: ['system-proxy', 'wireguard', 'global-mode']
---

## 一、核心定义

TUN 模式通过在操作系统网络栈中创建一个三层虚拟网卡接口（Virtual NIC）并接管系统路由表，直接拦截流经系统的 IP 数据包。

## 二、技术原理与工作机制

与仅修改浏览器环境变量的“系统代理”不同，TUN 模式能够接管命令行终端（Git、npm、curl）、桌面端 AI 应用、UWP 软件以及不遵循系统代理设置的各类游戏与开发工具。

## 三、工程限制与实际使用影响

在 Windows 与 macOS 上开启 TUN 模式通常需要管理员授权或安装系统服务（Service Mode）。
