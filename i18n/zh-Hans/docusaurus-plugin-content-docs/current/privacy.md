---
id: privacy
title: "隐私与分析 - ZTools 文档"
description: "ZTools 文档网站上的可选分析和错误监控如何工作，哪些构建设置会启用它们，以及你可以怎样加以限制。"
sidebar_label: "隐私"
sidebar_position: 98
---

# 隐私与分析

本页适用于 `ztools-docs.zaions.com` 上的 ZTools 文档网站。根据构建配置，网站可能会使用分析和错误监控服务。关于你在 ZTools 应用中输入的数据，请阅读单独的[应用隐私政策](https://ztools.zaions.com/privacy-policy)。

## 🔎 文档网站上可能运行哪些服务？ {#which-services-can-run-on-the-docs-site}

每项服务都是可选的。只有在对应的构建设置有值时，网站的源代码才会启用该服务。

| 服务 | 网站代码启用的内容 |
|---|---|
| Google Analytics 4 | 设置 `GA_MEASUREMENT_ID` 时，衡量页面流量。Docusaurus 配置要求对 IP 进行匿名化处理。 |
| Microsoft Clarity | 设置 `CLARITY_PROJECT_ID` 时，记录会话录像和热图。录像中显示的内容还取决于 Clarity 项目的遮盖设置。 |
| Amplitude | 设置 `AMPLITUDE_API_KEY` 时，记录页面浏览、会话、来源归因和文件下载。网站配置中已停用表单和元素交互的自动采集。 |
| Sentry | 设置 `SENTRY_DSN` 时，发送浏览器错误报告和抽样的性能追踪数据。追踪抽样率设为 10%，会话回放已停用。 |

未设置 Google Analytics 或 Clarity 时，构建中不包含其脚本。未设置 Amplitude 或 Sentry 时，其 SDK 不会初始化。没有这些服务，文档仍可正常使用。

## 📋 这些服务可能收到哪些信息？ {#what-information-can-reach-these-services}

启用后，这些服务可能会收到有关访问的详细信息，例如浏览的网址、引荐来源、浏览器和设备信息、事件以及错误上下文。向服务商发出的请求，也可能使该服务商获知你的网络地址。Clarity 可以记录页面交互和内容，具体取决于其遮盖设置。代码仓库中不显示每个服务商的账号设置。

代码要求 Google Analytics 对 IP 地址进行匿名化处理，并要求 Amplitude 的 SDK 在跟踪选项中不包含 IP 地址。这两项设置都不能证明每个服务商都会排除城市数据，或从不接收完整的网络地址。Sentry 回放已停用，并且有一个导航面包屑字段被精简为路径名；其他错误上下文仍可能会发送。请避免在文档网址中放入私人信息。

本页说明的是对文档网站的访问，不涉及 [ZTools 应用](https://ztools.zaions.com/privacy-policy)对文件、提示词、语音录音、听写或其他输入内容的处理。应用的政策列出了处理这些内容的服务商，包括用于共享 AI 的 Anthropic（Anthropic 的共享额度不可用时为 OpenAI）、用于转写的 Groq，以及用于方案付款的 Polar。

## ⚙️ 如何限制分析？ {#how-can-i-limit-analytics}

文档网站没有内置的分析开关，其代码也不会响应浏览器的 Do Not Track（请勿跟踪）信号。你可以使用浏览器的跟踪保护或内容拦截器，限制向这些服务发出的请求。Google 还提供[用于停用 Analytics 的浏览器插件](https://tools.google.com/dlpage/gaoptout)。浏览器设置或拦截器能否阻止某个请求，取决于你的具体设置。

## 🗓️ 数据会保留多久？ {#how-long-is-data-kept}

保留期限取决于已启用的服务商及其账号设置。这些设置尚未针对本网站进行核实，因此本页不承诺固定的删除日期。如需询问文档网站的分析数据，请使用 [ztools.zaions.com/contact](https://ztools.zaions.com/contact) 上的表单。

## 🔗 在哪里可以查看配置？ {#where-can-i-check-the-configuration}

公开的代码仓库中有[构建设置](https://github.com/aoneahsan/ztools-docs/blob/main/docusaurus.config.ts)和[客户端初始化](https://github.com/aoneahsan/ztools-docs/blob/main/src/clientModules/third-party-analytics.ts)。服务商的账号设置和构建机密不在其中公开。

关于应用的数据处理，请阅读 [ZTools 隐私政策](https://ztools.zaions.com/privacy-policy)；关于本文档网站的问题，请使用 [ztools.zaions.com/contact](https://ztools.zaions.com/contact) 上的表单。

访问密钥、已连接的助手或 Webhook 能访问你 ZTools 账号中的哪些内容，以及哪些内容绝不会离开 ZTools，见[面向开发者的 ZTools](/docs/developers#what-an-outside-app-can-reach)。

*最近更新：2026-11-21*
