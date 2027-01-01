---
id: privacy
title: "プライバシーと解析：ZTools ドキュメント"
description: "ZTools のドキュメントサイトで任意のアクセス解析とエラー監視がどう動くか、どのビルド設定でそれぞれが有効になるか、制限するには何ができるかを説明します。"
sidebar_label: "プライバシー"
sidebar_position: 98
---

# プライバシーと解析

このページは、`ztools-docs.zaions.com` にある ZTools のドキュメントサイトについて説明します。ビルドの設定によっては、アクセス解析とエラー監視のサービスを使うことがあります。ZTools のアプリに入力するデータについては、別の[アプリのプライバシーポリシー](https://ztools.zaions.com/privacy-policy)を読んでください。

## 🔎 ドキュメントサイトで動く可能性があるサービス {#which-services-can-run-on-the-docs-site}

どのサービスも任意です。サイトのソースコードは、対応するビルド設定に値がある場合だけ、そのサービスを有効にします。

| サービス | サイトのコードで有効になるもの |
|---|---|
| Google アナリティクス 4 | `GA_MEASUREMENT_ID` が設定されている場合に、ページの閲覧状況を計測します。Docusaurus の設定で IP の匿名化を求めています。 |
| Microsoft Clarity | `CLARITY_PROJECT_ID` が設定されている場合に、セッションの記録とヒートマップを作成します。記録に何が映るかは、Clarity のプロジェクトのマスク設定にもよります。 |
| Amplitude | `AMPLITUDE_API_KEY` が設定されている場合に、ページの閲覧、セッション、流入元、ファイルのダウンロードを計測します。フォームと要素の操作の自動取得は、サイトの設定で無効にしています。 |
| Sentry | `SENTRY_DSN` が設定されている場合に、ブラウザーのエラー報告と、抽出したパフォーマンスのトレースを送ります。トレースの抽出率は 10% に設定し、セッションのリプレイは無効にしています。 |

Google アナリティクスまたは Clarity の設定がない場合、そのスクリプトはビルドに含まれません。Amplitude または Sentry の設定がない場合、その SDK は初期化されません。これらのサービスがなくても、ドキュメントは動作します。

## 📋 これらのサービスに届く可能性がある情報 {#what-information-can-reach-these-services}

有効な場合、これらのサービスは、閲覧した URL、参照元、ブラウザーとデバイスの情報、イベント、エラーの状況など、訪問に関する詳細を受け取ることがあります。プロバイダーへのリクエストによって、お使いのネットワークアドレスがそのプロバイダーに伝わることもあります。Clarity は、マスク設定に従って、ページの操作と内容を記録することがあります。各プロバイダーのアカウント設定は、リポジトリでは確認できません。

サイトのコードは、Google アナリティクスに IP アドレスの匿名化を求め、Amplitude の SDK には追跡オプションに IP アドレスを含めないよう指定しています。ただし、どちらの設定も、すべてのプロバイダーが市区町村のデータを除外していることや、完全なネットワークアドレスを決して受け取らないことを証明するものではありません。Sentry のリプレイは無効で、ナビゲーションのパンくず情報のフィールド 1 つはパス名だけに減らしています。それ以外のエラーの状況は、送信されることがあります。ドキュメントの URL に個人情報や機密情報を入れないでください。

このページが説明しているのは、ドキュメントサイトへの訪問です。[ZTools のアプリ](https://ztools.zaions.com/privacy-policy)でのファイル、プロンプト、音声の録音、音声入力、その他の入力内容の処理については説明していません。それらを扱うプロバイダーは、アプリのポリシーに記載しています。共有 AI は Anthropic（Anthropic の共有クレジットを利用できないときは OpenAI）、文字起こしは Groq、プランの支払いは Polar などです。

## ⚙️ アクセス解析を制限するには {#how-can-i-limit-analytics}

ドキュメントサイトには、アクセス解析を切り替える機能がありません。また、サイトのコードは、ブラウザーの Do Not Track 信号に応じた動作をしません。ブラウザーの追跡防止機能やコンテンツブロッカーを使うと、これらのサービスへのリクエストを制限できます。Google も、[Google アナリティクスを無効にするブラウザーアドオン](https://tools.google.com/dlpage/gaoptout)を提供しています。ブラウザーの設定やブロッカーでリクエストが止まるかどうかは、お使いの環境によります。

## 🗓️ データの保存期間 {#how-long-is-data-kept}

保存期間は、有効になっているプロバイダーとそのアカウント設定によって決まります。このサイトについては、それらの設定を確認していないため、決まった削除日をこのページで約束することはしません。ドキュメントのアクセス解析データについてのお問い合わせは、[ztools.zaions.com/contact](https://ztools.zaions.com/contact) のフォームをご利用ください。

## 🔗 設定を確認できる場所 {#where-can-i-check-the-configuration}

公開リポジトリで、[ビルド設定](https://github.com/aoneahsan/ztools-docs/blob/main/docusaurus.config.ts)と[クライアント側の初期化](https://github.com/aoneahsan/ztools-docs/blob/main/src/clientModules/third-party-analytics.ts)を確認できます。プロバイダーのアカウント設定とビルドのシークレットは、そこでは公開していません。

アプリのデータの取り扱いについては、[ZTools のプライバシーポリシー](https://ztools.zaions.com/privacy-policy)を読んでください。このドキュメントサイトについてのご質問は、[ztools.zaions.com/contact](https://ztools.zaions.com/contact) のフォームをご利用ください。

アクセスキー、接続したアシスタント、Webhook が ZTools アカウントの何を使えるか、また何が ZTools の外に決して出ないかは、[開発者向けの ZTools](/docs/developers#what-an-outside-app-can-reach)で説明しています。

最終更新：2026年11月21日
