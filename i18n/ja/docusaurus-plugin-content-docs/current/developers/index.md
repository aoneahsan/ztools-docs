---
id: index
title: "開発者向けの ZTools"
description: "ZTools のお気に入り、プリセット、履歴、コレクション、ワークフロー、QR コードを、スクリプト、アシスタント、自分のサーバーから使う方法と、アプリからは決して触れられないものを説明します。"
sidebar_label: "概要"
sidebar_position: 0
slug: /developers
topics: [developers, api, mcp, webhooks]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# 開発者向けの ZTools

**ZTools のデータは、自分で接続したものを使って、ZTools の外から読み取り、変更できます。** アクセスキーを持つスクリプト、Claude や ChatGPT などのアシスタント、変更のたびに通知を受け取る自分のサーバーです。どれも**アカウント**の[**ほかのアプリ**](https://ztools.zaions.com/account/other-apps)で設定し、無料を含むすべてのプランで使えます。

キー、アシスタント、Webhook が使えるのは、それぞれにチェックを入れたものだけです。どれも本人として動作し、ZTools で自分に見えないものは見えません。

## 3 つの方法 {#three-ways-in}

| 方法 | 用途 | 詳しい説明 |
|---|---|---|
| アクセスキーと API | スクリプト、スプレッドシート、自作のアプリから、プリセットを一覧にする、実行を履歴に保存する、QR コードの移動先を変える | [アクセスキー](./access-keys.md)、[API](./api.md) |
| アシスタント | Claude、ChatGPT、Claude Code、Cursor に「JSON のプリセットを探して」「デザインのコレクションを整理して」と頼む | [アシスタント](./assistants.md) |
| Webhook | QR コードがスキャンされたときなど、何かが変わるとすぐに、ZTools が署名付きのメッセージをサーバーに送る | [Webhook](./webhooks.md) |

カレンダーフィードはありません。ZTools には、カレンダーに載せるような日付の決まった予定がないためです。

## 外部のアプリから使えるもの {#what-an-outside-app-can-reach}

| | 対象 |
|---|---|
| **読み取りと変更** | お気に入り、プリセット、ツールの履歴とタグ、コレクション、ワークフロー、動的 QR コード、追跡中のサイト、設定、通知。QR コードのスキャンは読み取り専用です。設定は変更できますが、削除はできません。 |
| **読み取り専用** | チームとそのメンバー、ダッシュボードのワークスペース、共有したリンクと文書、公開コンテンツ（自分のコメント、レビュー、投票と、公開済みの ZTools ブログ）。ほかの人も関わるため、変更できるのは ZTools だけです。 |
| **常に読み取り専用で含まれるもの** | プラン、その上限、今日の利用状況。何にチェックを入れても、すべてのキーとアシスタントが読み取れます。 |
| **使えないもの** | 下の一覧にあるものすべて。 |

削除は部分ごとに別のチェックで、自分で入れない限りオフです。アシスタントが 1 回の操作で何かを削除することはありません。アシスタントは依頼するだけで、ZTools で承認するまで何も削除されません。

### 外部のアプリからは決して使えないもの {#what-an-outside-app-can-never-reach}

- プラン、支払い、購入手続き。現在のプランを読み取ることはできますが、変更はできません。
- メールアドレスと Google ログイン。
- 2 段階ログイン、リカバリーコード、記憶したブラウザー。
- アクセスキー、Webhook のシークレット、接続済みアシスタントそのもの。
- 保存した Growth Suite のプロバイダーのキー。ご自身のパスフレーズで封をしたままです。
- Speak の録音と AI アシスタントの会話。ZTools の外に出ることはありません。
- 管理画面のすべてと、ほかの人の非公開データ。

## アドレス一覧 {#the-addresses}

| | アドレス |
|---|---|
| API のベース URL | `https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1` |
| OpenAPI ドキュメント | API のベース URL の下にある [`/openapi.json`](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.json) と [`/openapi.md`](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.md)。キーは不要 |
| アシスタント用の MCP サーバー | `https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp` |

OpenAPI ドキュメントは、API が提供するものと同じフィールドの一覧から生成しています。そのため、API が返さないフィールドが載ることはありません。

## プランごとの上限 {#limits-on-each-plan}

| プラン | アクセスキー | 1日のリクエスト数 | Webhook のアドレス | 接続済みアシスタント |
|---|---:|---:|---:|---:|
| 無料 | 5 | 5,000 | 3 | 3 |
| ZTools Pro、Growth Pro、Growth Pro Team | 25 | 50,000 | 20 | 10 |
| Growth Ultimate、Growth Ultimate Team | 50 | 100,000 | 40 | 25 |

2 つのプランを利用している場合は、大きいほうの数が適用されます。リクエスト数は、自分のすべてのキーとアシスタントを合わせて数え、協定世界時（UTC）の午前 0 時にリセットされます。「ほかのアプリ」の**プランの利用状況**に、今日の回数が表示されます。プランは[プランのページ](https://ztools.zaions.com/growth/pricing)にあります。

## キーとシークレットは、もう一度ログインするまで表示されません {#keys-and-secrets-stay-hidden}

キーや Webhook のシークレットは、作成したときに表示されます。もう一度表示できるのは、改めてログインしてから 10 分以内だけです。[2 段階ログイン](./two-step-sign-in.md)がオンの場合、そのログインには認証アプリのコードも必要です。それより前にログインした場合も、「ほかのアプリ」のほかの操作はそのまま使えます。機密の値を表示する前に、ZTools がもう一度ログインを求めます。

キーを作成したとき、アシスタントを接続したとき、Webhook を追加したときは、そのつどメールをお送りします。身に覚えのない変更があれば、気づくことができます。

## このセクションの内容 {#in-this-section}

- [アクセスキー](./access-keys.md)：作成、表示、置き換え、削除。
- [API](./api.md)：リクエストの認証、エラー、結果のページ分け、すべてのリソースと例。
- [アシスタント](./assistants.md)：Claude、ChatGPT、Claude Code、Cursor の手順。
- [Webhook](./webhooks.md)：すべてのイベント、送信される内容、署名の確認。
- [2 段階ログイン](./two-step-sign-in.md)：スマートフォンのコード、リカバリーコード、記憶したブラウザー。
- [開発者向けの変更履歴](./changelog.md)：ここで変わったことを新しい順に。

API についてのご質問は [ztools.zaions.com/contact](https://ztools.zaions.com/contact) へお送りください。
