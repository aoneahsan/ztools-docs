---
id: assistants
title: "Claude、ChatGPT、Claude Code、Cursor を ZTools に接続"
description: "MCP を使って Claude、ChatGPT、Claude Code、Cursor を ZTools に接続し、読み取りや変更ができるものを選びます。アシスタントが求めた削除の確認と、接続の解除も説明します。"
sidebar_label: "アシスタント"
sidebar_position: 3
topics: [developers, mcp, assistants, claude, chatgpt]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# アシスタント

**Claude、ChatGPT、Claude Code、Cursor を接続すると、プリセットを探す、コレクションを整理する、QR コードの移動先を変えるといったことを頼めます。** アシスタントが扱えるのは許可したものだけで、ZTools で承認するまで何も削除しません。アドレスは、どのアシスタントでも同じです。

```text
https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp
```

これは ZTools の MCP サーバーです。キーは要りません。アシスタントから ZTools に移動し、Google でログインして、できることを選びます。このアドレスは、**ほかのアプリ**の**アシスタント**に、コピーボタン付きで表示されています。

## 接続する {#connecting}

### Claude {#claude}

1. Claude で **Settings**、**Connectors** の順に開き、**Add custom connector** を選びます。
2. 名前を ZTools にして、上のアドレスを貼り付けます。
3. **Connect** を選びます。ZTools が開くので、Google でログインし、Claude にできることを選びます。

### ChatGPT {#chatgpt}

1. ChatGPT で **Settings**、**Apps and connectors**、**Advanced** の順に開き、開発者モードをオンにします。カスタムコネクターを使える ChatGPT のプランが必要です。
2. **Create** を選び、名前を ZTools にして、上のアドレスを貼り付け、**OAuth** を選びます。
3. ChatGPT が ZTools を開きます。Google でログインし、できることを選びます。

### Claude Code {#claude-code}

1. ターミナルで次を実行します。

   ```bash
   claude mcp add --transport http ztools https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp
   ```

2. Claude Code を起動して `/mcp` と入力し、**ztools**、**Authenticate** の順に選びます。
3. ブラウザーで ZTools が開きます。Google でログインし、Claude Code ができることを選びます。

### Cursor {#cursor}

1. **Cursor Settings**、**MCP** の順に開いてサーバーを追加するか、`~/.cursor/mcp.json` に次の内容を書きます。

   ```json
   {
     "mcpServers": {
       "ztools": { "url": "https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp" }
     }
   }
   ```

2. Cursor の一覧に、ログインが必要なサーバーとして **ztools** が表示されます。それを選びます。
3. ブラウザーで ZTools が開きます。Google でログインし、Cursor ができることを選びます。

## 許可する内容 {#what-you-agree-to}

開くページの名前は**Claude を ZTools に接続**で、お使いのアシスタントの名前が入ります。アプリの作成元と戻り先のアドレスに続いて、アクセスキーと同じ表が表示されます。ZTools のデータの各部分に対する**読み取り**、**変更**、**削除**と、**チームと共有の項目を読み取る**です。プラン、その上限、今日の利用状況は、読み取り専用で必ず含まれます。各部分の内容は、[各チェックで使えるもの](./access-keys.md#what-each-tick-reaches)に載せています。

接続には、「ノートパソコンの Claude」のように 60 文字までの名前を付けられます。その後、**許可**を選びます。何も共有しない場合は**拒否**を選びます。リクエストの有効時間は 10 分です。過ぎたら、アシスタントから接続をやり直してください。

[2 段階ログイン](./two-step-sign-in.md)がオンの場合は、記憶したブラウザーでも、接続時に認証アプリのコードを求められます。アシスタントが接続されるたびに、メールでお知らせします。

アシスタントに見えるのは、チェックで許可したツールだけです。一覧の取得、読み取り、作成、変更ができ、**削除**にチェックを入れた部分では、削除を「依頼」できます。[アクセスできないものの一覧](./index.md#what-an-outside-app-can-never-reach)にあるものには決して届かず、キー、ほかの接続、2 段階ログインの管理もできません。

## 削除は承認を待ってから {#removing-waits-for-your-yes}

アシスタントが 1 回の操作で何かを削除することはありません。プリセットの削除を頼むと、アシスタントは ZTools へのリンクを受け取り、それを渡してきます。

```text
https://ztools.zaions.com/developers/confirm/<request id>
```

**削除の確認**のページには、求められている対象、その内容、一緒に削除されるものが表示されます。QR コードの場合はスキャンの記録も削除され、印刷済みのコードは移動先につながらなくなります。コレクションの場合はまとめだけが削除され、ツールは残ります。**削除**か**残す**を選んでください。AI モデルが代わりに承認することはできません。

リクエストは 10 分で期限が切れ、その場合は何も削除されません。「残す」を選んでもアシスタントに返事は送られず、リクエストはそのまま期限切れになります。待っているリクエストは、**ほかのアプリ**にも**確認待ち**として表示され、**確認して決める**から開けます。

## 名前の変更と接続の解除 {#renaming-and-disconnecting}

接続したアシスタントは、**ほかのアプリ**に 1 行ずつ表示されます。名前、接続した日時、最後に使われた日時がわかります。

- **名前を変更**で、行に表示される名前を変えられます。空欄にすると、アシスタント本来の名前に戻ります。
- **削除**を選んでもう一度押すと、アシスタントはすぐにアクセスできなくなります。次のリクエストは拒否され、使うには最初から接続し直す必要があります。

## 接続できる数 {#how-many-you-can-connect}

無料プランでは 3 つまで接続できます。ZTools Pro、Growth Pro、Growth Pro Team は 10、Growth Ultimate と Growth Ultimate Team は 25 です。アシスタントのリクエストは、キーのリクエストと合わせて [1日のリクエスト数](./api.md#rate-limits)に数えられます。

## アシスタントが読むのは、自分で書いた内容です {#your-own-writing}

プリセットの名前、保存した実行のメモ、コレクションの説明は、書いたとおりのデータとしてアシスタントに渡ります。ZTools は、それがデータであることをアシスタントに伝えます。ただし、ほかの場所の文章をメモに貼り付けた場合、後でそのメモを読むアシスタントは、その文章も読むことになります。

## MCP クライアントの開発者へ {#for-mcp-client-developers}

サーバーは、上のアドレスで Streamable HTTP の MCP に対応しています。トークンがない場合は、保護されたリソースのメタデータを示す `WWW-Authenticate` ヘッダーとともに `401` を返します。

```text
https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp/.well-known/oauth-protected-resource
```

認可サーバーは `https://luzmtjynzrxwqwzlswjq.supabase.co/auth/v1` で、動的クライアント登録と PKCE に対応しています。ツールの名前は `list_<resource>`、`get_<resource>`、`create_<resource>`、`update_<resource>`、`prepare_delete_<resource>` で、リソースは [API](./api.md) のものと同じです。自分で動かすクライアントでは、アクセスキーも Bearer トークンとして使えます。
