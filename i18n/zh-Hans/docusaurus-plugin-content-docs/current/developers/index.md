---
id: index
title: "面向开发者的 ZTools"
description: "从脚本、助手或你的服务器访问你的 ZTools 收藏、预设、历史记录、合集、工作流和二维码，以及外部应用绝对无法触及的内容。"
sidebar_label: "概览"
sidebar_position: 0
slug: /developers
topics: [developers, api, mcp, webhooks]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# 面向开发者的 ZTools

**你可以用自己连接的程序，从 ZTools 之外读取和修改你的 ZTools 数据。** 可以是持有访问密钥的脚本，可以是 Claude 或 ChatGPT 这样的助手，也可以是接收每次变化的你自己的服务器。全部在**账号**的[**其他应用**](https://ztools.zaions.com/account/other-apps)中设置，所有方案都支持，包括免费版。

密钥、助手或 Webhook 只能获得你为它勾选的内容。每一个都以你的身份操作，你自己在 ZTools 中看不到的内容，它也看不到。

## 三种接入方式 {#three-ways-in}

| 方式 | 用途 | 详细说明 |
|---|---|---|
| 访问密钥和 API | 用脚本、电子表格或你自己的应用列出预设、把一次运行存入历史记录，或把二维码指向新的地址 | [访问密钥](./access-keys.md)、[API](./api.md) |
| 助手 | 让 Claude、ChatGPT、Claude Code 或 Cursor“找出我的 JSON 预设”或“整理我的 Design 合集” | [助手](./assistants.md) |
| Webhook | 一有变化，例如有人扫描了你的二维码，ZTools 就会立即向你的服务器发送带签名的消息 | [Webhook](./webhooks.md) |

没有日历订阅源。ZTools 中没有适合放进日历的带日期事件。

## 外部应用能访问什么 {#what-an-outside-app-can-reach}

| | 内容 |
|---|---|
| **读取和修改** | 你的收藏、预设、工具历史记录及其标签、合集、工作流、动态二维码、监测的网站、偏好设置和通知。二维码的扫描记录只能读取。偏好设置可以修改，但绝不能删除。 |
| **只读** | 你的团队及其成员、仪表盘工作区、你分享的链接和文档，以及公开内容：你的评论、评价和投票，还有已发布的 ZTools 博客。这些内容涉及他人，因此只有 ZTools 本身可以更改。 |
| **始终可读，且只读** | 你的方案、限额和今日用量。无论怎样勾选，每个密钥和助手都可以读取。 |
| **绝不开放** | 下面列表中的任何内容。 |

每个部分的删除权限都需要单独勾选，默认关闭。助手从不会一步就删除任何内容：它会先请求，在你于 ZTools 上同意之前，什么都不会删除。

### 外部应用绝对无法访问的内容 {#what-an-outside-app-can-never-reach}

- 你的方案、付款和结账。它可以读取你使用的是哪个方案，但不能更改。
- 你的邮箱地址和 Google 登录。
- 两步登录、恢复码和记住的浏览器。
- 访问密钥、Webhook 密钥和已连接的助手本身。
- 你保存的 Growth Suite 服务商密钥。它们始终由你的口令加密保护。
- Speak 录音和 AI 助手对话。它们绝不会离开 ZTools。
- 管理后台中的一切，以及其他人的私有数据。

## 地址 {#the-addresses}

| | 地址 |
|---|---|
| API 基础地址 | `https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1` |
| OpenAPI 文档 | API 基础地址下的 [`/openapi.json`](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.json) 和 [`/openapi.md`](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.md)，无需密钥 |
| 供助手使用的 MCP 服务器 | `https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp` |

OpenAPI 文档由 API 所用的同一份字段列表生成，因此绝不会描述 API 不返回的字段。

## 各方案的限额 {#limits-on-each-plan}

| 方案 | 访问密钥 | 每日请求数 | Webhook 地址 | 已连接的助手 |
|---|---:|---:|---:|---:|
| 免费版 | 5 | 5,000 | 3 | 3 |
| ZTools Pro、Growth Pro 和 Growth Pro Team | 25 | 50,000 | 20 | 10 |
| Growth Ultimate 和 Growth Ultimate Team | 50 | 100,000 | 40 | 25 |

同时使用两个方案时，以较高的数字为准。你的所有密钥和助手的请求合并计算，在 UTC 零点重新开始。“其他应用”中的**方案用量**会显示今日计数。各方案见[方案页面](https://ztools.zaions.com/growth/pricing)。

## 重新登录之前，密钥保持隐藏 {#keys-and-secrets-stay-hidden}

访问密钥或 Webhook 密钥会在创建时显示，之后只有在重新登录后的 10 分钟内才能再次显示。开启[两步登录](./two-step-sign-in.md)后，这次登录还需要身份验证器应用中的验证码。如果登录已超过这个时间，“其他应用”中的其他功能仍可使用，但显示任何机密内容之前，ZTools 会要求你重新登录。

每次创建密钥、连接助手或添加 Webhook，都会给你发送一封邮件，因此不是你做的更改也不会悄无声息。

## 本节内容 {#in-this-section}

- [访问密钥](./access-keys.md)：创建、显示、替换和删除。
- [API](./api.md)：随请求发送密钥、错误、结果分页，以及每种资源的示例。
- [助手](./assistants.md)：Claude、ChatGPT、Claude Code 和 Cursor 的分步说明。
- [Webhook](./webhooks.md)：每种事件、发送的内容，以及如何验证签名。
- [两步登录](./two-step-sign-in.md)：手机上的验证码、恢复码和记住的浏览器。
- [开发者更新日志](./changelog.md)：这里的变化，最新的在前。

关于 API 的问题，请前往 [ztools.zaions.com/contact](https://ztools.zaions.com/contact)。
