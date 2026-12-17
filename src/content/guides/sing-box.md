---
title: "sing-box 全平台配置与 TUN 模式实战教程"
description: "sing-box 全平台配置与 TUN 模式实战教程，覆盖支持协议（Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC）、订阅导入步骤、规则模式设置与常见问题排查。"
platform: "Windows / macOS / Android / iOS"
updatedAt: "2026-12-17"
supportedProtocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC']
---

## 适用平台与支持协议

- **支持平台**：Windows / macOS / Android / iOS
- **主流支持协议**：Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC

## 快速配置四步流程

1. **获取订阅链接**：登录你已选购的机场官网（如 [边缘节点](/airports/bianyuan-jiedian/) 或其他 [12 家收录品牌](/airports/)），在用户仪表盘复制对应客户端的订阅地址。
2. **导入订阅配置**：打开客户端，粘贴订阅 URL 并点击更新，等待节点列表与默认分流规则拉取完成。
3. **选择规则模式（Rule）**：日常使用务必选择「规则模式」，确保国内网站直连、海外请求走代理节点。
4. **开启系统代理或 TUN 模式**：浏览器日常访问开启系统代理即可；如需让终端命令行（Git/npm）或桌面软件全部走代理，请开启 TUN 模式。

## 常见异常排查

- 若提示**订阅更新失败**，请核查本地系统时间是否准确，或先关闭其他代理软件避免回环请求。
- 更多排查方法请查阅 [故障排查中心](/troubleshooting/) 与 [客户端百科](/wiki/sing-box/)。
