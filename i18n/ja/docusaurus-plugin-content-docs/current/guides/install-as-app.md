---
title: "ZTools をアプリとしてインストール（PWA）"
description: "パソコン、Android、iPhone、iPad に ZTools をアプリとしてインストールし、専用のウィンドウとアイコンで使う方法。読み込みには接続が必要で、オフラインモードがないことも正直に説明します。"
topics: [guide, pwa, install, offline]
sidebar_label: "アプリとしてインストール（PWA）"
sidebar_position: 6
---

# ZTools をアプリとしてインストール（PWA）

ZTools は、インストールできるプログレッシブウェブアプリ（PWA）です。インストールすると、ホーム画面や Dock にアイコンができ、ブラウザーの枠のない独立したウィンドウで開きます。ネイティブアプリのような使い心地です。

## パソコン（Chrome、Edge、Brave） {#desktop-chrome-edge-brave}

[ztools.zaions.com](https://ztools.zaions.com) を開き、アドレスバーの**インストールアイコン**をクリックします（またはブラウザーのメニューから「ZTools をインストール」を選びます）。専用のウィンドウで開き、ランチャーや Dock に追加されます。

## Android {#android}

Chrome でサイトを開き、メニューから**ホーム画面に追加／アプリをインストール**を選びます。（よりネイティブに近い使い心地がよければ、[Play ストアのアプリ](/docs/guides/android-app)もあります。）

## iPhone と iPad {#iphone--ipad}

Safari でサイトを開き、**共有 → ホーム画面に追加**をタップします。ZTools に iOS アプリはないため、iPhone や iPad のホーム画面に置くにはこの方法を使います。

## オフライン利用について正直に {#honest-note-on-offline-use}

**現在、ZTools を読み込むにはインターネット接続が必要です。** いつも最新のバージョンを表示できるように、あえてオフライン用のキャッシュを無効にしています。Service Worker のキャッシュがないため、接続がないと開けません。オフライン対応よりも常に最新であることを優先した、意図的な選択です。

デバイス内で行われることもあります。ツールが読み込まれた後は、ブラウザー内だけで動く無料のツールがデバイス上で処理し、入力内容はアップロードされません。つまり「アプリとしてインストール」とは、アプリのようなウィンドウとアイコンのことで、オフラインで使えるという意味ではありません。今後オフラインに対応した場合は、[変更履歴](/docs/changelog)でお知らせします。

## 次に読む {#next}

- [ZTools を使いこなす](/docs/guides/get-the-most-from-ztools)
- [ブラウザー拡張機能をインストール](/docs/guides/browser-extension)
