---
id: changelog
title: "ZTools 更新日志"
description: "ZTools 和本文档的变化，最新的在前，均标明日期：新工具、方案和额度、更新、Android 应用版本和开放平台。"
topics: [changelog, release]
sidebar_label: "更新日志"
sidebar_position: 99
---

# 更新日志

最新的在前。Android 版本在构建完成时列出；Play 商店一行说明目前可以安装哪个版本。

## 2026-11-21：从其他应用访问你的 ZTools 数据 {#2026-11-21--your-ztools-data-from-other-apps}

- **访问密钥、助手和 Webhook。** 持有访问密钥的脚本、Claude、ChatGPT、Claude Code 或 Cursor，以及你自己的服务器，现在都能访问你的收藏、预设、历史记录、合集、工作流、二维码等内容，范围仅限你勾选的部分。在“账号”的“其他应用”中设置。完整说明见[面向开发者的 ZTools](/docs/developers)。
- **两步登录。** 在“账号”的“安全”中，可以为 Google 登录再加上一个身份验证器应用的验证码。见[两步登录](/docs/developers/two-step-sign-in)。

## 2026-11-16：服务器工具，以及 ZTools Pro 带来的提升 {#2026-11-16--the-server-tools-and-what-ztools-pro-adds-to-them}

- **在我们服务器上运行的工具已经开放。** 去除背景、从图片和扫描版 PDF 中提取文字、AI 放大、音频和视频转换、转写、字幕、Office 转 PDF，以及 PDF 压缩。使用 Google 登录即可使用；文件处理完成后立即删除。
- **ZTools Pro 提高这些工具的每日额度，** 就像它对 AI 助手和 Speak 所做的那样。免费版保留自己的额度。各方案见[方案页面](https://ztools.zaions.com/growth/pricing)。
- **取消就是取消。** 在服务器任务启动时停止它，之后不会再显示错误。

## 2026-11-10：更新、额度和推广 {#2026-11-10--updates-allowances-and-promotions}

- **更新会自动送达已打开的标签页。** 一个不做任何缓存的小型 worker 会发现新版本，页面则在合适的时机加载。必须更新时，更新画面会说明原因，并提供一个“更新”按钮。见 [ZTools 如何保持最新](/docs/guides/updates)。
- **浏览器工具没有使用次数限制，也无需账号。** 每日或每月额度只适用于 AI 助手、Speak，以及在我们服务器上处理文件的工具。额度显示在功能旁边，数量取决于你的方案。各方案见[方案页面](https://ztools.zaions.com/growth/pricing)。
- **一条小推广。** 仪表盘和工具页面会显示一条有明确标注的广告，介绍 ZTools 团队的其他产品，绝不会是 ZTools 自己。包含去除推广的方案不会显示它。
- 新指南：[ZTools 如何保持最新](/docs/guides/updates)。

## 2026-11-07：迁移到 ZTools {#2026-11-07--moving-to-ztools}

- 应用中新增[其他工具网站的对比页面](https://ztools.zaions.com/alternatives)，本文档新增[迁移到 ZTools](/docs/compare) 指南。每篇指南用标明日期和来源的事实，与另一个工具网站作对比。

## Android 2.31.0：2026 年 11 月（下次上传至 Play） {#android-2310--november-2026-next-play-upload}

Google Play 目前提供的是 2.29.0。2.31.0 已构建完成，等待上传；它也包含 2.30.0 所列的全部内容，该版本从未上传。

- 网页更新通过网络安装，不会弹出提示。新的 Android 版本通过 Play 的即时应用内更新送达。
- 需要更新版本时，应用会说明，并提供一个“更新”按钮。
- 评价提示会在某件事顺利完成之后出现，例如复制了结果或工具运行完成，而不是在打开应用时出现。
- 底部面板不再被导航栏遮挡。

## Android 2.30.0：2026 年 10 月（未上传） {#android-2300--october-2026-not-uploaded}

- 手机布局，包含应用栏、底部栏和面板。
- 主要页面的互动导览。
- 焕新的首页和网站页眉。
- 通知改为在账号设置中开启，不再在每个页面弹出提示。
- 修复小屏幕上的布局问题。

## 2026-10-28：Speak 指南 {#2026-10-28--speak-guide}

- 新指南：[Speak](/docs/guides/speak)。录下你的想法，然后核对 Speak 建议的笔记和任务。

## 2026-10-27：导览、手机应用视图和方案 {#2026-10-27--tours-a-phone-app-view-and-plans}

- 页面导览，以及六个画面的[使用介绍](https://ztools.zaions.com/walkthrough)。
- 在手机上，主要页面以应用画面的形式打开，并带有底部栏。
- 一个免费版和多个付费方案，通过 Polar 付款。阅读[发布文章](/blog/whats-new-2026-10)。

## 2026-10-26：网站地图和订阅源页面 {#2026-10-26--sitemap-and-feed-pages}

- 便于阅读的[网站地图](/sitemap)和[订阅源](/feed)页面，另有 `/feed.xml`。网站地图中的每个地址都带有最近一次更改的日期。

## 2026-07-23：完整目录和指南 {#2026-07-23--full-catalog-and-guides}

- 目录中的每个工具都有一个页面，按分类排列。
- 首批任务指南，包括 Android 应用和将 ZTools 安装为应用。

## 0.1.0 — 2026-05-06

文档网站上线，使用 Docusaurus 3，包含 20 个最常用工具的页面、网站地图和 RSS 订阅源，通过 GitHub Pages 部署在 `ztools-docs.zaions.com`。源代码：[github.com/aoneahsan/ztools-docs](https://github.com/aoneahsan/ztools-docs)。
