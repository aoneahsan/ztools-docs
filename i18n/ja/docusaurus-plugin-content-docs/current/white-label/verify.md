---
title: "ライセンスを確認"
description: "ZTools のホワイトラベルライセンスを、キーまたは使用中のドメインで確認する方法、公開ライセンスファイルの内容、証明書だけでは証明にならない理由を説明します。"
sidebar_label: "ライセンスを確認"
sidebar_position: 4
topics: [white-label, verification]
last_update:
  date: 2026-11-13
  author: The ZTools team
---

# ライセンスを確認

ZTools のライセンスは、[確認ページ](https://ztools.zaions.com/verify-license)で誰でも確認できます。確認は当社のライセンスサービスが行い、問い合わせた時点の記録を読み取ります。

## キーで確認 {#by-key}

証明書にあるキーを貼り付けます。`ZTOOLS-WL-` で始まります。表示されるのは、発行先、ドメインとプラットフォーム、日付という公開情報だけです。メールアドレス、価格、秘密鍵が表示されることはありません。

## ドメインで確認 {#by-domain}

提供環境が動いているドメインを入力します。ライセンスサービスは、提供環境が次の場所で配信しているファイルを読み取り、

```text
https://<domain>/.well-known/ztools-white-label-license.json
```

その中に書かれたキーを確認します。ファイルは次のような形です。

```json
{
  "$schema": "ztools-white-label-license",
  "product": "ZTools",
  "publicKey": "ZTOOLS-WL-…",
  "client": "Client name",
  "domain": "tools.example.com",
  "verifyUrl": "https://ztools.zaions.com/verify-license?key=ZTOOLS-WL-…",
  "issuedAt": "2026-11-13"
}
```

証明書の PDF は、その隣の `/.well-known/ztools-white-label-license.pdf` にあります。どちらのファイルも、展開時に当社が追加します。買い手の作業は必要ありません。

## 結果の意味 {#what-the-answers-mean}

| 結果 | 意味 |
|---|---|
| 有効 | 当社が発行したキーで、ライセンスは有効です。 |
| 準備中 | 支払い済みですが、提供環境はまだ公開されていません。 |
| 取り消し済み | ライセンスが、条件に反して、または対象外のドメインで使用されました。 |
| ドメインが異なる | このドメインのファイルには、別のドメインのライセンスが書かれています。 |
| ファイルなし | このドメインは、ZTools のライセンスファイルを配信していません。 |
| 応答なし | ドメインに接続できませんでした。代わりにキーで確認してください。 |

証明書の PDF だけでは、記録にすぎません。証明になるのは、その場での確認です。
