---
id: changelog
title: "ZTools 开发者更新日志"
description: "ZTools API、MCP 服务器、Webhook 和两步登录的变化，最新的在前，均标明日期。API 的当前版本为 v1；各方案的限额见概览。"
sidebar_label: "开发者更新日志"
sidebar_position: 6
topics: [developers, changelog]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# 开发者更新日志

最新的在前。API 的当前版本为 `v1`。

## 2026-11-21：开放平台 {#2026-11-21}

- **[API](./api.md)。** 使用[访问密钥](./access-keys.md)（`zt_pat_…`）读取和修改你的收藏、预设、工具历史记录和标签、合集、工作流、动态二维码、监测的网站、偏好设置和通知。二维码扫描记录、团队、工作区、分享的链接和文档，以及公开内容只能读取。[OpenAPI 文档](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.json)无需密钥。
- **[助手](./assistants.md)。** Claude、ChatGPT、Claude Code 和 Cursor 通过 MCP 连接，使用 Google 登录和你选择的勾选项。助手请求的删除操作须等你在 ZTools 上同意。
- **[Webhook](./webhooks.md)。** 20 种事件和一种测试事件，按 Standard Webhooks 签名。每次发送包含事件、时间，以及项目的 ID 和名称；如果该地址开启了**包含具体内容**，还会包含内容本身。
- **[两步登录](./two-step-sign-in.md)。** Google 登录之后输入身份验证器应用中的验证码，另有十个恢复码，还可以选择让浏览器记住 30 天。
- Speak 录音和 AI 助手对话不在其中任何一项内，绝不会离开 ZTools。
- 各方案的限额见[概览](./index.md#limits-on-each-plan)。没有日历订阅源。
