---
id: api
title: "ZTools の API"
description: "ZTools の REST API：ベース URL、Authorization ヘッダー、応答の形式、エラー、カーソルによるページ分け、リクエストの上限、そしてすべてのリソースの curl の例。"
sidebar_label: "ZTools の API"
sidebar_position: 2
topics: [developers, api, rest, openapi]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# ZTools の API

**ZTools API は、自分の ZTools のデータを扱う JSON の REST API です。** すべてのリクエストに[アクセスキー](./access-keys.md)を付け、1 つのベース URL に送ります。

```text
https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1
```

機械で読める説明は [OpenAPI ドキュメント](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.json)です（[Markdown 版](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.md)もあります）。キーは不要で、API が提供するものと同じフィールドの一覧から作られています。以下の例では、最初に 2 つのシェル変数を設定します。

```bash
export ZTOOLS_API="https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1"
export ZTOOLS_KEY="zt_pat_…"   # from Account → Other apps
```

## リクエストを認証する {#signing-requests}

キーを Bearer トークンとして送ります。

```bash
curl "$ZTOOLS_API/presets" -H "Authorization: Bearer $ZTOOLS_KEY"
```

リクエストは本人として動作します。見えるのは ZTools で自分に見える行とまったく同じで、キーにチェックを入れた部分に限られます。API は、接続したアプリのログイントークンも受け付けますが、アシスタントは通常、代わりに [MCP](./assistants.md) で ZTools を使います。

本文は `Content-Type: application/json` の JSON で、64 KB までです。リソースにないフィールドは、無視されずに必ず拒否されます。

## 返ってくるもの {#what-comes-back}

1 つの項目は `data` の中に入って返ります。

```json
{ "data": { "id": "3d0c7f52-9b1e-4f0a-8c6d-51a2e7b04f19", "name": "Brand colors", "tool_ids": ["color-picker", "contrast-checker"] } }
```

一覧は、`meta` の付いたページとして返ります。

```json
{ "data": [ { "id": "…" }, { "id": "…" } ], "meta": { "next_cursor": "eyJyIjoi…", "limit": 20 } }
```

作成すると、新しい項目とともに `201` を返します。削除すると、本文なしで `204` を返します。アシスタントが求めた削除の場合は `202` です（[削除](#removing)をご覧ください）。

## エラー {#errors}

エラーはすべて同じ形です。`message` は、そのまま人に見せられる文です。お問い合わせの際は、`correlation_id` をお知らせください。

```json
{
  "error": {
    "code": "scope_required",
    "message": "This credential needs the presets:write permission.",
    "details": { "scope": "presets:write" },
    "correlation_id": "req_228becbff290bcfa"
  }
}
```

| ステータス | `code` | どんなとき |
|---|---|---|
| 400 | `invalid_request` | フィールドが足りない、許可されていない、または形が違う（`details.issues` に 1 つずつ示されます）。本文が JSON ではない。またはカーソルの期限が切れている |
| 401 | `invalid_token` | キーがない。またはキーが間違っている、期限切れ、削除済み |
| 403 | `scope_required` | キーにこの操作のチェックがない。必要なチェックは `details.scope` に示されます |
| 404 | `not_found` | その ID のものが自分のアカウントにない。ほかの人の ID や、形式の正しくない ID も含みます |
| 405 | `method_not_allowed` | アドレスはあるが、このメソッドは使えない。`/teams` への `POST` など |
| 409 | `conflict` | すでに存在する。すでにお気に入りに入っているツールなど |
| 413 | `payload_too_large` | 本文が 64 KB を超えている |
| 429 | `rate_limited` | リクエストが多すぎる。`Retry-After` の秒数だけ待ってください |
| 500 | `internal` | 当社側で問題が起きた |

## 結果のページ分け {#pages-of-results}

一覧は 20 件ずつ返ります。`limit` で 1 から 50 まで指定できます。続きがあるときは `meta.next_cursor` にカーソルが入るので、同じ条件のまま `cursor` として渡してください。`null` なら、すべて取得済みです。

```bash
curl "$ZTOOLS_API/history?limit=50" -H "Authorization: Bearer $ZTOOLS_KEY"
curl "$ZTOOLS_API/history?limit=50&cursor=eyJyIjoi…" -H "Authorization: Bearer $ZTOOLS_KEY"
```

カーソルの有効時間は 15 分で、作成されたときと同じ条件でだけ使えます。期限が切れたら、カーソルなしで最初からやり直してください。

各一覧の並び順は 1 つに決まっていて、下の各リソースに書いてあります。一部の一覧では、`field.eq=value` の形で絞り込めます。

## リクエストの上限 {#rate-limits}

- **1 分あたり 120 リクエスト**。キーまたはアシスタントごとの上限で、暴走したループを早い段階で止めます。
- **1日のリクエスト数**は、すべてのキーとアシスタントを合わせた本人単位の上限です。無料は 5,000、ZTools Pro、Growth Pro、Growth Pro Team は 50,000、Growth Ultimate と Growth Ultimate Team は 100,000 です。1日の区切りは、協定世界時（UTC）の午前 0 時です。

応答には、`RateLimit-Limit`、`RateLimit-Remaining`、`RateLimit-Reset`（2 つの上限のうち、残りの少ないほうがリセットされるまでの秒数）が付きます。`429` には `Retry-After` も付きます。拒否されたリクエストも数に入るため、短い間隔で再試行を続けると、拒否され続けます。

## 削除 {#removing}

**削除**にチェックを入れたキーでは、`DELETE` を送ると項目がすぐに削除され、`204` を返します。

アシスタントが何かの削除を求めても、すぐには何も削除されません。API は `202` を返します。

```json
{
  "data": {
    "status": "pending_confirmation",
    "confirm_url": "https://ztools.zaions.com/developers/confirm/8a41c0d2-7e5b-4f3a-9c18-0b6d2e9f7a35",
    "expires_at": "2026-11-21T09:40:00.000Z"
  }
}
```

リンクを開き、含まれる内容と一緒に削除されるものを確認して、**削除**か**残す**を選びます。リクエストは 10 分で期限が切れ、その場合は何も削除されません。詳しくは[アシスタント](./assistants.md#removing-waits-for-your-yes)をご覧ください。

## ZTools のデータ {#your-ztools-data}

各部分は、`:read` のチェックで読み取り、`:write` で作成と変更、`:delete` で削除ができます。

### お気に入り {#favorites}

ハートで保存したツールで、自分で決めた順番（`sort_order`）に並びます。お気に入りの ID はツールの ID で、ZTools のアドレスに含まれるものと同じです。

| | |
|---|---|
| アドレス | `GET /favorites` · `POST /favorites` · `GET`, `PATCH`, `DELETE /favorites/{tool_id}` |
| フィールド | `id`, `tool_id`, `sort_order`, `added_at`, `updated_at` |
| 送信するもの | `tool_id`（必須）、`sort_order` |

```bash
curl -X POST "$ZTOOLS_API/favorites" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"tool_id": "json-formatter"}'

curl -X DELETE "$ZTOOLS_API/favorites/json-formatter" -H "Authorization: Bearer $ZTOOLS_KEY"
```

### プリセット {#presets}

名前を付けて保存したツールの設定で、最近変更した順です。`data` には、ツールが保存したままの設定が入ります。`usage_count` は ZTools が数えます。プリセットのツールは作成時に決まり、変更できません。

| | |
|---|---|
| アドレス | `GET /presets` · `POST /presets` · `GET`, `PATCH`, `DELETE /presets/{id}` |
| 絞り込み | `tool_id.eq` |
| フィールド | `id`, `tool_id`, `name`, `description`, `tags`, `data`, `usage_count`, `created_at`, `updated_at` |
| 送信するもの | `tool_id`、`name`、`data`（作成時はすべて必須）、`description`、`tags` |

```bash
curl "$ZTOOLS_API/presets?tool_id.eq=json-formatter" -H "Authorization: Bearer $ZTOOLS_KEY"
```

```json
{
  "data": [
    {
      "id": "b7e2d1c4-5a3f-4e8b-9d60-1f2c3a4b5c6d",
      "tool_id": "json-formatter",
      "name": "API responses, 2 spaces",
      "description": null,
      "tags": ["work"],
      "data": { "indent": 2, "sortKeys": true },
      "usage_count": 14,
      "created_at": "2026-10-02T08:14:31.000Z",
      "updated_at": "2026-11-18T16:40:05.000Z"
    }
  ],
  "meta": { "next_cursor": null, "limit": 20 }
}
```

`data` の中のキーはツールのもので、ツールごとに異なります。書き込む前に、ZTools で作成したプリセットを読み取り、その形を確認してください。

### 履歴とタグ {#history-and-tags}

保存したツールの実行で、新しい順（`ran_at`）です。実行の `input`、`output`、`options` は保存時に決まります。その後に変更できるのは、アプリと同じく `note`、`tags`、`is_pinned`、`is_archived` だけです。履歴のタグは別の一覧で、名前順です。

| | |
|---|---|
| アドレス | `GET /history` · `POST /history` · `GET`, `PATCH`, `DELETE /history/{id}` · `GET /history_tags` · `POST /history_tags` · `GET`, `PATCH`, `DELETE /history_tags/{id}` |
| 履歴のフィールド | `id`, `tool_id`, `input`, `output`, `options`, `operation`, `processing_ms`, `note`, `tags`, `is_pinned`, `is_archived`, `ran_at`, `updated_at` |
| タグのフィールド | `id`, `name`, `color`, `created_at`, `updated_at` |
| 送信するもの | 履歴：`tool_id`（必須）のほか、`input`、`output`、`options`、`operation`、`processing_ms`、`note`、`tags`、`is_pinned`、`is_archived` のいずれか · タグ：`name`（必須）、`color` |

```bash
curl -X PATCH "$ZTOOLS_API/history/5c9e0a1b-2d3f-4a5b-8c7d-6e9f0a1b2c3d" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"note": "Invoice export for October", "is_pinned": true}'
```

### コレクション {#collections}

用途ごとにまとめたツールで、自分で決めた順番に並びます。`tool_ids` には、ツールが ID で入ります。

| | |
|---|---|
| アドレス | `GET /collections` · `POST /collections` · `GET`, `PATCH`, `DELETE /collections/{id}` |
| フィールド | `id`, `name`, `description`, `icon`, `color`, `tool_ids`, `sort_order`, `created_at`, `updated_at` |
| 送信するもの | `name`（必須）、`description`、`icon`、`color`、`tool_ids`、`sort_order` |

```bash
curl -X POST "$ZTOOLS_API/collections" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Brand colors", "tool_ids": ["color-picker", "contrast-checker"]}'
```

コレクションを削除すると、なくなるのはまとめだけです。中のツールは残ります。

### ワークフロー {#workflows}

作成したツールのつながりで、最近変更した順です。`nodes` にはステップとその設定、`edges` にはあるステップの出力を次に渡す方法が入ります。`run_count` は ZTools が数えます。`is_public` を設定すると、アプリで共有したときと同じように、リンクを知っている人は誰でも開いてコピーできます。ここにあるのは、自分のワークフローだけです。

| | |
|---|---|
| アドレス | `GET /workflows` · `POST /workflows` · `GET`, `PATCH`, `DELETE /workflows/{id}` |
| フィールド | `id`, `name`, `description`, `nodes`, `edges`, `is_public`, `author_name`, `run_count`, `created_at`, `updated_at` |
| 送信するもの | `name`、`nodes`、`edges`（作成時はすべて必須）、`description`、`is_public`、`author_name` |

```bash
curl -X PATCH "$ZTOOLS_API/workflows/0e4a8b2c-6d1f-4c3e-a5b7-9f8e7d6c5b4a" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Resize, compress, rename"}'
```

### 動的 QR コードとスキャン {#dynamic-qr-codes}

作成した動的 QR コードで、新しい順です。コードの ID は、画像から開く短縮リンクに含まれるコードです。`destination` はスキャンした人の移動先で、`http` か `https` のアドレスです。`is_active` をオフにするとコードが一時停止し、スキャンすると代わりにお知らせが表示されます。`scan_count` と `last_scan_at` は ZTools が記録します。

スキャンは読み取り専用で、新しい順です。`code.eq` でコードごとに絞り込めます。それぞれに、日時と、おおよその場所、デバイスが入っています。ZTools は IP アドレスを保存しません。

| | |
|---|---|
| アドレス | `GET /qr_codes` · `POST /qr_codes` · `GET`, `PATCH`, `DELETE /qr_codes/{code}` · `GET /qr_scans` |
| コードのフィールド | `id`, `label`, `destination`, `is_active`, `scan_count`, `last_scan_at`, `created_at`, `updated_at` |
| スキャンのフィールド | `id`, `code`, `scanned_at`, `country`, `region`, `city`, `device`, `os`, `browser`, `referer_host` |
| 送信するもの | `destination`（必須）、`label`、`is_active` |

印刷したコードの移動先を変える：

```bash
curl -X PATCH "$ZTOOLS_API/qr_codes/k7Qp2x" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"destination": "https://example.com/menu-winter"}'
```

最新のスキャンを読み取る：

```bash
curl "$ZTOOLS_API/qr_scans?code.eq=k7Qp2x&limit=50" -H "Authorization: Bearer $ZTOOLS_KEY"
```

コードを削除するとスキャンの記録も削除され、印刷済みのコードは移動先につながらなくなります。

### 追跡中のサイト {#tracked-sites}

AI ボットの訪問を数えているサイトで、新しい順です。`site_key` は可視性ピクセルに入っているキーで、ZTools が作成します。ボットの日ごとの回数は、アプリの中だけで見られます。

| | |
|---|---|
| アドレス | `GET /tracked_sites` · `POST /tracked_sites` · `GET`, `PATCH`, `DELETE /tracked_sites/{id}` |
| フィールド | `id`, `name`, `url`, `site_key`, `created_at` |
| 送信するもの | `name`、`url`（どちらも必須） |

```bash
curl -X POST "$ZTOOLS_API/tracked_sites" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Shop", "url": "https://shop.example.com"}'
```

### 設定 {#preferences}

`accessibility`、`i18n`、`appTheme`、`pushNotifications`、`notifications` の各分野に、設定のオブジェクトが 1 つずつあります。ID は分野の名前です。設定は読み取りと変更だけができ、削除はできません。

| | |
|---|---|
| アドレス | `GET /preferences` · `POST /preferences` · `GET`, `PATCH /preferences/{area}` |
| フィールド | `id`, `key`, `value`, `updated_at` |
| 送信するもの | 作成時は `key` と `value`、変更時は `value` |

```bash
curl "$ZTOOLS_API/preferences/appTheme" -H "Authorization: Bearer $ZTOOLS_KEY"
```

`value` は、アプリが保存しているその分野の設定です。1 つの設定を変えるには、その分野を読み取り、該当するキーだけを変更し、オブジェクト全体を `value` として送り返します。

### 通知 {#notifications}

ZTools の受信箱で、新しい順です。読み取り、既読や未読への変更、消去ができます。通知を書くのは ZTools で、API からは作成できません。

| | |
|---|---|
| アドレス | `GET /notifications` · `GET`, `PATCH`, `DELETE /notifications/{id}` |
| フィールド | `id`, `type`, `title`, `body`, `priority`, `severity`, `action_url`, `action_text`, `source`, `expires_at`, `read_at`, `created_at` |
| 送信するもの | `read_at`：日時を入れると既読、`null` で未読になります |

```bash
curl -X PATCH "$ZTOOLS_API/notifications/9a8b7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"read_at": "2026-11-21T09:30:00Z"}'
```

## 共有、読み取り専用 {#shared-read-only}

これらはほかの人も関わるため、キーの設定にかかわらず、ZTools の外からは読み取り専用です。`POST`、`PATCH`、`DELETE` には `405` を返します。どれも**チームと共有の項目を読み取る**のチェック（`shared:read`）が必要で、ページは `GET /<name>`、1 件は `GET /<name>/{id}` で取得します。

| アドレス | 含まれる内容 | 並び順 |
|---|---|---|
| `/teams` | 所有または所属しているチーム：`name`、`seats`、`is_owner` | 名前 |
| `/team_members` | 各チームのメンバー。`display_name`、`role`、`is_you` が入ります。メールアドレスや写真は含まれません。`team_id.eq` で絞り込めます | 参加日 |
| `/workspaces` | ダッシュボードのワークスペースの `name` と、どれが既定か。レイアウトは含まれません | 最近の変更 |
| `/shared_links` | 共有したツールの結果：リンクの ID、ツール、タイトル、公開範囲、開かれた回数、期限。リンク先の内容は含まれません | 新しい順 |
| `/shared_documents` | リンクで共有した法的文書と、開いた回数、書き出した回数。文書の本文は含まれません | 新しい順 |
| `/comments` | 共有されたツールのコンテンツに書いたコメント | 新しい順 |
| `/reviews` | ZTools のツールに書いたレビューと、その評価、役に立った数 | 新しい順 |
| `/review_votes` | `helpful` または `not-helpful` と評価したレビュー | 新しい順 |
| `/product_votes` | `up` または `down` に投票した製品 | 新しい順 |
| `/blog_posts` | ZTools ブログの公開済みの記事：タイトル、抜粋、タグ、`url`。本文は `url` にあります | 新しい順 |

```bash
curl "$ZTOOLS_API/team_members?team_id.eq=2b6f9d3e-1a4c-4e7b-8f0a-3c5d7e9f1b2a" \
  -H "Authorization: Bearer $ZTOOLS_KEY"
```

## プランと利用状況 {#your-plan-and-use}

どのキーとアシスタントも、チェックなしで読み取れます（`account:read`）。

| アドレス | 含まれる内容 |
|---|---|
| `GET /account` | 項目は 1 つです。ZTools が判定した現在の `plan`、`ztools_pro`、トライアル中のプランとその終了日、プランの `limits`（`null` は上限なし）、そして `other_apps`（キー、1日のリクエスト数、Webhook のアドレス、アシスタントの 4 つの上限と、今日のリクエスト数）が入ります |
| `GET /usage` | Growth Suite の利用状況を月ごと、上限ごとに。自分またはチームの分で、新しい月から順に並びます |
| `GET /token` | このリクエストのキーの種類と、持っているスコープ（[例](./access-keys.md#checking-what-a-key-can-do)） |

```bash
curl "$ZTOOLS_API/account" -H "Authorization: Bearer $ZTOOLS_KEY"
```

支払い、決済、請求の ID は、ここには含まれません。

## API では提供しないもの {#what-the-api-never-serves}

Speak の録音と音声メモ、AI アシスタントの会話、Growth Suite のプロバイダーのキー、支払い、メールアドレスと Google ログイン、2 段階ログイン、キー、シークレット、接続そのもの、管理画面、ほかの人の非公開データ。キーにどのチェックが入っていても、これらに届くアドレスはありません。
