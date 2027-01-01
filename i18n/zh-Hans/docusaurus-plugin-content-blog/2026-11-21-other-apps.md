---
slug: other-apps-2026-11
title: "从脚本、助手或你的服务器访问你的 ZTools 数据"
description: "ZTools 推出访问密钥、Claude 和 ChatGPT 连接、带签名的 Webhook 和两步登录，每一项都只能访问你勾选的那部分 ZTools 数据。"
authors:
  - name: "The ZTools team"
    url: https://ztools.zaions.com
last_update:
  date: 2026-12-29
  author: The ZTools team
---

# 从脚本、助手或你的服务器访问你的 ZTools 数据

你的菜单上印着一个二维码，而菜单每季都会更换。在此之前，要把它指向新的地址，就得打开 ZTools。从今天起，脚本、助手或你自己的服务器都可以替你完成。

<!-- truncate -->

## 三种接入方式 {#three-ways-in}

**账号**的**其他应用**中新增了三个部分，所有方案都可使用。

- **访问密钥**让脚本或电子表格以你的身份使用 [ZTools API](/docs/developers/api)：列出你的预设、把一次运行存入历史记录，或把二维码指向新页面。
- **助手**可连接 Claude、ChatGPT、Claude Code 或 Cursor。让它查找预设或整理合集。它请求删除内容时，ZTools 会先在单独的页面上询问你。
- **Webhook** 会在内容一有变化时立即向你的服务器发送带签名的消息，例如有人扫描了你的二维码。

每一项都只能获得你为它勾选的内容。从外部访问时，你的团队、分享的链接和公开内容只能读取。Speak 录音和 AI 助手对话绝不会离开 ZTools。

## 两步登录 {#two-step-sign-in}

在**账号**的**安全**中，现在可以为 Google 登录再加上身份验证器应用的六位验证码。你会得到十个恢复码，还可以让不与他人共用的浏览器在 30 天内免输验证码。

## 更多阅读 {#where-to-read-more}

[面向开发者的 ZTools](/docs/developers) 有完整说明：每个勾选项能访问什么、附示例的所有 API 地址、Webhook 事件及签名验证方法，以及手机丢失时该怎么办。
