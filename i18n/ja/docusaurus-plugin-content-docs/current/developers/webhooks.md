---
id: webhooks
title: "ZTools の Webhook"
description: "ZTools の Webhook のすべてのイベントと送信内容、Node と Python で Standard Webhooks の署名を確認する方法、再試行、一時停止、自動停止の仕組みを説明します。"
sidebar_label: "Webhook"
sidebar_position: 4
topics: [developers, webhooks, standard-webhooks]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# Webhook

**QR コードがスキャンされたときなど、何かが変わるとすぐに、ZTools が署名付きのメッセージをサーバーに送ります。** どのメッセージにも [Standard Webhooks](https://www.standardwebhooks.com/) の署名が付くので、ZTools から届いたもので、途中で改ざんされていないことをサーバーで確かめられます。アドレスは、**アカウント**の[**ほかのアプリ**](https://ztools.zaions.com/account/other-apps)にある **Webhook** で追加します。

イベントは、アプリ、Android、アクセスキー、アシスタントのどこから変更しても発生します。

## アドレスを追加する {#adding-an-address}

1. **Webhook を追加**を選びます。
2. **送信先のアドレス**にアドレスを貼り付けます。
3. **送信するイベント**で、送るイベントにチェックを入れます。
4. サーバーで内容が必要でなければ、**書かれた内容を含める**はオフのままにします（[下の説明](#what-a-delivery-carries)をご覧ください）。
5. **Webhook を追加する**を選び、署名シークレットをコピーします。`whsec_` で始まります。

アドレスは、インターネットから届くものである必要があります。

- `https` だけで、ポートは 443 か 8443。
- アドレスにユーザー名やパスワードは入れられません。代わりに署名を確認してください。
- プライベートネットワーク、ローカルホスト、ZTools のアドレスは使えません。アドレスは追加時と送信のたびに確認し、リダイレクトはたどりません。

アドレスが追加されると、メールでお知らせします。

## イベント {#events}

| イベント | どんなとき |
|---|---|
| `favorite.added` | ツールがハートで保存された |
| `favorite.removed` | ツールがお気に入りから外れた |
| `preset.created` | プリセットが保存された |
| `preset.updated` | プリセットの名前か内容が変わった |
| `preset.deleted` | プリセットが削除された |
| `history.saved` | ツールの実行が履歴に保存された |
| `history.deleted` | 履歴の項目が削除された |
| `collection.created` | コレクションが作成された |
| `collection.updated` | ツールが追加、削除された、または名前が変わった |
| `collection.deleted` | コレクションが削除された |
| `workflow.created` | ワークフローが作成された |
| `workflow.updated` | ワークフローのステップが変わった |
| `workflow.deleted` | ワークフローが削除された |
| `qr_code.created` | コードが作成された |
| `qr_code.updated` | 移動先が変わった、または一時停止された |
| `qr_code.scanned` | コードがスキャンされた |
| `qr_code.deleted` | コードが削除された |
| `tracked_site.added` | AI ボットを数えるサイトが追加された |
| `tracked_site.removed` | サイトが削除された |
| `notification.created` | 受信箱に通知が届いた |
| `webhook.test` | **テストイベントを送信**を選んだとき |

`.updated` のイベントは、自分で書いた内容が変わったときだけ発生します。プリセットの使用回数、ワークフローの実行回数、コードのスキャン数など、ZTools が数える値では送信されません。

## 送信される内容 {#what-a-delivery-carries}

送信は、JSON の本文を持つ `POST` です。本文には、イベントの `type`、発生した日時の `timestamp`、`data` が入ります。この例の署名は作り物の値です。実際の署名は、自分のシークレットで確認できます。

**「書かれた内容を含める」がオフの場合**、`data` に入るのは、項目の `id`、`name`、`occurred_at` だけです。書いた内容が ZTools の外に出ることはありません。

```http
POST /hooks/ztools HTTP/1.1
Content-Type: application/json
User-Agent: ZTools-Webhooks/1.0
webhook-id: msg_4f1d2c3b5a6e4d7c8b9a0f1e2d3c4b5a
webhook-timestamp: 1795253405
webhook-signature: v1,K5oZfzN95Z9UVu1EsfQmfVNQhnkZ2pj9o9NDN/H/pI4=

{"type":"qr_code.scanned","timestamp":"2026-11-21T09:30:05.214Z","data":{"id":"scan_5521","name":"k7Qp2x","occurred_at":"2026-11-21T09:30:05.214Z"}}
```

項目の種類ごとの `id` と `name` の中身：

| イベント | `data.id` | `data.name` |
|---|---|---|
| `favorite.*` | ツールの ID | ツールの ID |
| `preset.*`, `collection.*`, `workflow.*`, `tracked_site.*` | 項目の ID | 項目の名前 |
| `history.*` | 実行の ID | ツールの ID |
| `qr_code.created`, `.updated`, `.deleted` | コードそのもの | コードのラベル |
| `qr_code.scanned` | スキャン（`scan_<n>` の形） | スキャンされたコード |
| `notification.created` | 通知の ID | 通知のタイトル |
| `webhook.test` | なし：`data` は `{"message": "Test event"}` | |

**「書かれた内容を含める」がオンの場合**、`data` には項目のフィールドも入ります。[API](./api.md#your-ztools-data) が返すものと同じで、実行の入力と出力、メモ、プリセットの設定、QR コードの移動先などです。削除の場合は、削除される直前の項目が入ります。

オンにするには、もう一度ログインする必要があります。[2 段階ログイン](./two-step-sign-in.md)がオンの場合は、認証アプリのコードも必要です。それ以降、書いた内容がそのアドレスに送られるようになるためです。設定はアドレスごとに保存され、行には**書かれた内容を含みます。** または **ID と名前だけです。** と表示されます。

タイムアウトの後など、同じイベントが同じアドレスに 2 回以上届くことがあります。1 つのイベントの再試行では `webhook-id` が変わらないので、この値を保存し、処理済みのものは飛ばしてください。

## ZTools から届いたことを確認する {#checking-a-delivery}

署名は、`v1,` に続けて、`<webhook-id>.<webhook-timestamp>.<body>` の HMAC-SHA256 を base64 にしたものです。鍵はシークレットで、`whsec_` より後の部分を base64 でデコードして使います。2 つのシークレットで署名している間は、`webhook-signature` に空白区切りで複数の署名が入ることがあります（[シークレットを置き換える](#replacing-the-secret)をご覧ください）。どれか 1 つが一致すれば、受け入れてください。

確認するときの 3 つの決まり：

- **生の本文**を、1 バイトも変えずに使います。解析してから書き出し直した JSON は一致しません。
- `webhook-timestamp` がサーバーの時計から 5 分より離れていたら拒否します。これで、古いメッセージの再送による攻撃を防げます。
- 一定時間で比較します（タイミング攻撃への対策）。

[Standard Webhooks のライブラリ](https://github.com/standard-webhooks/standard-webhooks)なら、どれでも 3 つすべてを行います。ライブラリを使わない場合は次のとおりです。

### Node の例 {#node}

```js
import express from 'express';
import { createHmac, timingSafeEqual } from 'node:crypto';

/** True when a delivery is signed with your ZTools secret and is less than 5 minutes old. */
function verifyZtoolsWebhook(secret, headers, rawBody) {
  const id = headers['webhook-id'];
  const timestamp = headers['webhook-timestamp'];
  const signatures = headers['webhook-signature'];
  if (!id || !timestamp || !signatures) return false;
  if (!/^\d+$/.test(timestamp) || Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;

  const key = Buffer.from(secret.replace(/^whsec_/, ''), 'base64');
  const expected = createHmac('sha256', key).update(`${id}.${timestamp}.${rawBody}`).digest();

  return signatures.split(' ').some((part) => {
    const [version, value] = part.split(',');
    if (version !== 'v1' || !value) return false;
    const given = Buffer.from(value, 'base64');
    return given.length === expected.length && timingSafeEqual(given, expected);
  });
}

const app = express();

// express.raw keeps the body as bytes, so the signature can be checked.
app.post('/hooks/ztools', express.raw({ type: 'application/json' }), (req, res) => {
  const rawBody = req.body.toString('utf8');
  if (!verifyZtoolsWebhook(process.env.ZTOOLS_WEBHOOK_SECRET, req.headers, rawBody)) {
    return res.status(400).end();
  }
  const event = JSON.parse(rawBody);
  // Answer first; do slow work after, keyed on req.headers['webhook-id'].
  res.status(204).end();
  console.log(event.type, event.data.id);
});

app.listen(3000);
```

### Python {#python}

```python
import base64
import hashlib
import hmac
import os
import time

from flask import Flask, request

def verify_ztools_webhook(secret, headers, raw_body):
    """True when a delivery is signed with your ZTools secret and is less than 5 minutes old."""
    msg_id = headers.get("webhook-id")
    timestamp = headers.get("webhook-timestamp")
    signatures = headers.get("webhook-signature")
    if not (msg_id and timestamp and signatures):
        return False
    if not timestamp.isdigit() or abs(time.time() - int(timestamp)) > 300:
        return False

    key = base64.b64decode(secret.removeprefix("whsec_"))
    signed = f"{msg_id}.{timestamp}.".encode() + raw_body
    expected = base64.b64encode(hmac.new(key, signed, hashlib.sha256).digest()).decode()

    for part in signatures.split(" "):
        version, _, value = part.partition(",")
        if version == "v1" and hmac.compare_digest(value, expected):
            return True
    return False

app = Flask(__name__)

@app.post("/hooks/ztools")
def ztools_hook():
    raw_body = request.get_data()  # the bytes as sent
    if not verify_ztools_webhook(os.environ["ZTOOLS_WEBHOOK_SECRET"], request.headers, raw_body):
        return "", 400
    event = request.get_json()
    print(event["type"], event["data"].get("id"))
    return "", 204
```

どちらのサンプルも、ZTools が実際に使う署名処理に対し、シークレットが 1 つの場合と 2 つの場合で確認しています。

## 応答、再試行、自動停止 {#answering-retries-and-turning-off}

10 秒以内に `2xx` のいずれかで応答し、時間のかかる処理はその後に行ってください。それ以外の応答や、時間内に応答がない場合は、失敗として扱います。

ZTools は、5 秒、5 分、30 分、2 時間、5 時間、10 時間、さらに 10 時間の間隔で再試行します。約 27 時間で合計 8 回、`webhook-id` は常に同じです。最後の試行の後は送信を止めますが、記録からもう一度送信できます。

- `410 Gone` と応答すると、アドレスはすぐにオフになります。
- 5日間失敗が続いたアドレスは、オフになります。

どちらの場合も、最後のエラーをメールでお知らせし、行には**失敗が続いたためオフ**と表示されます。オフの間のイベントは送信されません。サーバーを直してから、**再びオンにする**を選んでください。

## アドレスを管理する {#managing-an-address}

- **テストイベントを送信**を選ぶと、`webhook.test` がすぐにアドレスへ送られます。
- **送信した内容**は送信の記録です。日時、イベント、サーバーの応答、かかった時間、何回目の試行かがわかります。失敗したものには、次に再試行する日時が表示されます。**もう一度送信**を選ぶと、もう 1 回送ります。
- **一時停止**を選ぶと、**再開**を選ぶまで送信が止まります。
- **削除**を選んでもう一度押すと、それ以降は何も送信されません。

### シークレットの表示と置き換え {#replacing-the-secret}

**シークレットを表示**は、[アクセスキー](./access-keys.md#showing-a-key-again)と同じく、ログインから 10 分以内に使えます。

**シークレットを置き換える**を選んでもう一度押すと、新しいシークレットが作成されます。その後 24 時間は、すべての送信に両方のシークレットで署名するため、`webhook-signature` には 2 つの署名が入り、サーバーの切り替えに 1日の余裕があります。その後は、新しいほうだけで署名します。

## 作成できる数 {#how-many-you-can-have}

無料プランでは、Webhook のアドレスを 3 つまで追加できます。ZTools Pro、Growth Pro、Growth Pro Team は 20、Growth Ultimate と Growth Ultimate Team は 40 です。送信は、1日のリクエスト数には数えません。
