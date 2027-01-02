---
title: "ZTools 如何保持最新"
description: "ZTools 网页应用和 Android 应用如何加载新版本，更新画面的含义，什么时候必须更新，以及你的草稿为什么不会丢失。"
topics: [guide, updates, android, pwa]
sidebar_label: "ZTools 如何保持最新"
sidebar_position: 8
last_update:
  date: 2026-11-10
---

# ZTools 如何保持最新

你什么都不用做。ZTools 会自动加载新版本，并选在不打断任务的时机。

## 在网页上 {#on-the-web}

一个小型 worker 会发现新版本的发布。它不做任何缓存，唯一的工作就是通知页面。随后页面会在合适的时机加载新版本，因此已打开的标签页不会停留在旧版本。

## 在 Android 上 {#on-android}

- 新的 Android 版本通过 Google Play 的即时应用内更新送达。
- 其他一切，例如工具的修复，都以带签名的网页更新通过网络送达，无需前往商店。

## 更新画面的含义 {#what-the-update-screen-means}

大多数版本不需要你做任何事。必须更新时，ZTools 会显示更新画面，说明原因，并提供一个“立即更新”按钮。点按它，然后从刚才的地方继续。

## 我的内容安全吗？ {#is-my-work-safe}

安全。你输入的内容不会丢失：草稿会在更新后保留。

如果网络断开，页面会被一条提示覆盖，直到你恢复连接。提示会自动消失，你输入的内容不会丢失。更新检查也会等到恢复连接后再进行。

## 接下来 {#next}

- [将 ZTools 安装为应用（PWA）](/docs/guides/install-as-app)
- [安装 Android 应用](/docs/guides/android-app)
- [更新日志](/docs/changelog)
