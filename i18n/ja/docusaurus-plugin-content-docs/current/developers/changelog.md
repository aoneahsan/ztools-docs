---
id: changelog
title: "ZTools 開発者向けの変更履歴"
description: "ZTools の API、MCP サーバー、Webhook、2 段階ログインの変更を、日付付きで新しい順に掲載しています。API の現在のバージョンは v1 です。プランごとの上限は概要にあります。"
sidebar_label: "開発者向けの変更履歴"
sidebar_position: 6
topics: [developers, changelog]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# 開発者向けの変更履歴

新しい順です。API の現在のバージョンは `v1` です。

## 2026年11月21日：オープンプラットフォーム {#2026-11-21}

- **[API](./api.md)。** お気に入り、プリセット、ツールの履歴とタグ、コレクション、ワークフロー、動的 QR コード、追跡中のサイト、設定、通知を、[アクセスキー](./access-keys.md)（`zt_pat_…`）で読み取り、変更できます。QR コードのスキャン、チーム、ワークスペース、共有リンクと文書、公開コンテンツは読み取り専用です。[OpenAPI ドキュメント](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.json)にキーは要りません。
- **[アシスタント](./assistants.md)。** Claude、ChatGPT、Claude Code、Cursor を、Google ログインと選んだチェックを使って MCP で接続します。アシスタントが求めた削除は、ZTools で承認するまで行われません。
- **[Webhook](./webhooks.md)。** 20 種類のイベントと 1 つのテストイベントに、Standard Webhooks の署名が付きます。送信するのは、イベント、その日時、項目の ID と名前です。アドレスで**書かれた内容を含める**をオンにした場合だけ、内容も送ります。
- **[2 段階ログイン](./two-step-sign-in.md)。** Google の後に入力する認証アプリのコード、10 個のリカバリーコード、選んで使える 30日間のブラウザーの記憶。
- Speak の録音と AI アシスタントの会話は、このどれにも含まれず、ZTools の外に出ることはありません。
- プランごとの上限は[概要](./index.md#limits-on-each-plan)にあります。カレンダーフィードはありません。
