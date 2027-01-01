---
title: "将 ZTools 安装为应用（PWA）"
description: "在桌面、Android、iPhone 和 iPad 上将 ZTools 安装为应用，拥有自己的窗口和图标。并如实说明：它需要联网才能加载，没有离线模式。"
topics: [guide, pwa, install, offline]
sidebar_label: "安装为应用（PWA）"
sidebar_position: 6
---

# 将 ZTools 安装为应用（PWA）

ZTools 是可安装的渐进式网页应用（PWA）。安装后，你会得到主屏幕或程序坞图标，以及没有浏览器界面的独立窗口，用起来就像原生应用。

## 桌面（Chrome、Edge、Brave） {#desktop-chrome-edge-brave}

打开 [ztools.zaions.com](https://ztools.zaions.com)，点击地址栏中的**安装图标**（或浏览器菜单 → “安装 ZTools……”）。它会在自己的窗口中打开，并出现在启动器或程序坞中。

## Android {#android}

在 Chrome 中打开网站，然后使用菜单 → **添加到主屏幕/安装应用**。（如果想要更完整的原生体验，还有 [Play 商店应用](/docs/guides/android-app)。）

## iPhone / iPad {#iphone--ipad}

在 Safari 中打开网站，点按**共享 → 添加到主屏幕**。ZTools 没有 iOS 应用，因此这就是把它留在 iPhone 或 iPad 主屏幕上的方法。

## 关于离线使用的如实说明 {#honest-note-on-offline-use}

**ZTools 目前需要网络连接才能加载。** 应用有意停用了离线缓存，以便始终提供最新版本：没有 service worker 缓存，因此没有网络时无法打开。这是经过考虑的取舍：宁可始终最新，也不提供离线使用。

真正在本地进行的是：工具加载后，免费的浏览器工具会在你的设备上完成工作，你输入的内容不会上传。所以，“安装为应用”指的是类似应用的窗口和图标，而不是可以离线使用。如果以后支持离线，会在[更新日志](/docs/changelog)中说明。

## 接下来 {#next}

- [用好 ZTools](/docs/guides/get-the-most-from-ztools)
- [安装浏览器扩展](/docs/guides/browser-extension)
