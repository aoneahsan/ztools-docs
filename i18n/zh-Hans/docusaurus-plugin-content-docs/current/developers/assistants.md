---
id: assistants
title: "将 Claude、ChatGPT、Claude Code 或 Cursor 连接到 ZTools"
description: "通过 MCP 将 Claude、ChatGPT、Claude Code 或 Cursor 连接到 ZTools，选择它可以读取和修改什么，确认它请求的删除操作，以及断开连接。"
sidebar_label: "助手"
sidebar_position: 3
topics: [developers, mcp, assistants, claude, chatgpt]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# 助手

**连接 Claude、ChatGPT、Claude Code 或 Cursor，让它查找预设、整理合集，或把二维码指向新的地址。** 它只能使用你允许的内容，未经你在 ZTools 上同意，绝不会删除任何东西。所有助手都使用同一个地址：

```text
https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp
```

这是 ZTools 的 MCP 服务器。你不需要密钥：助手会带你到 ZTools，用 Google 登录并选择它可以做什么。**其他应用**的**助手**下会显示这个地址，并有复制按钮。

## 连接 {#connecting}

### Claude {#claude}

1. 在 Claude 中打开 **Settings**，进入 **Connectors**，选择 **Add custom connector**。
2. 命名为 ZTools，并粘贴上面的地址。
3. 选择 **Connect**。ZTools 会随之打开；使用 Google 登录，并选择 Claude 可以做什么。

### ChatGPT {#chatgpt}

1. 在 ChatGPT 中打开 **Settings**，依次进入 **Apps and connectors**、**Advanced**，开启 developer mode。你的 ChatGPT 方案需要支持自定义连接器。
2. 选择 **Create**，命名为 ZTools，粘贴上面的地址，并选择 **OAuth**。
3. ChatGPT 会打开 ZTools；使用 Google 登录，并选择它可以做什么。

### Claude Code {#claude-code}

1. 在终端中运行：

   ```bash
   claude mcp add --transport http ztools https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp
   ```

2. 启动 Claude Code，输入 `/mcp`，选择 **ztools**，然后选择 **Authenticate**。
3. 浏览器会打开 ZTools；使用 Google 登录，并选择 Claude Code 可以做什么。

### Cursor {#cursor}

1. 打开 **Cursor Settings**，进入 **MCP** 并添加服务器，或在 `~/.cursor/mcp.json` 中写入：

   ```json
   {
     "mcpServers": {
       "ztools": { "url": "https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp" }
     }
   }
   ```

2. Cursor 会显示 **ztools** 需要登录，选择它。
3. ZTools 会在浏览器中打开；使用 Google 登录，并选择 Cursor 可以做什么。

## 你同意的内容 {#what-you-agree-to}

打开的页面标题为**将 Claude 连接到 ZTools**，其中是你所用助手的名称。页面会说明该应用的开发者是谁、完成后会把你带回哪里，然后显示与访问密钥相同的表格：ZTools 数据的每个部分都有**读取**、**修改**和**删除**，另有**读取团队和共享内容**。你的方案、限额和今日用量始终包含在内，只能读取。各部分见[每个勾选项能访问什么](./access-keys.md#what-each-tick-reaches)。

你可以为连接命名，最多 60 个字符，例如“笔记本电脑上的 Claude”。然后选择**允许**，或选择**拒绝**，不分享任何内容。请求的有效期为 10 分钟；过期后，请从助手重新开始连接。

开启[两步登录](./two-step-sign-in.md)后，即使在已记住的浏览器上，连接时也需要输入身份验证器应用中的验证码。每次有助手连接时，我们都会给你发送邮件。

助手只能看到勾选项允许的工具。它可以列出、读取、创建和修改；对于勾选了**删除**的部分，它只能请求删除。它绝对无法访问[绝不开放的内容](./index.md#what-an-outside-app-can-never-reach)，也不能管理密钥、其他连接或两步登录。

## 删除须等你同意 {#removing-waits-for-your-yes}

助手从不会一步就删除任何内容。当你让它删除一个预设时，它会得到一个指向 ZTools 的链接，并转交给你：

```text
https://ztools.zaions.com/developers/confirm/<request id>
```

**确认删除**页面会列出请求删除的对象、它包含的内容，以及会一并删除的内容。对于二维码，一并删除的是扫描记录，已印刷的二维码也不再跳转；对于合集，只删除分组，工具仍然保留。选择**删除**或**保留**。模型不能替你同意。

请求在 10 分钟后过期，届时不会删除任何内容。选择保留时，不会向助手发送答复，请求只会自行过期。等待中的请求也会在**其他应用**中显示为**等你决定**，并附有**查看并决定**。

## 重命名和断开连接 {#renaming-and-disconnecting}

每个已连接的助手在**其他应用**中都有一行：名称、连接时间和上次使用时间。

- **重命名**会更改该行的名称。留空则恢复为助手自己的名称。
- 选择**删除**，然后再按一次，助手立即失去访问权限。它的下一个请求会被拒绝，并且必须从头重新连接。

## 可以连接多少个 {#how-many-you-can-connect}

免费版允许 3 个助手。ZTools Pro、Growth Pro 和 Growth Pro Team 允许 10 个；Growth Ultimate 和 Growth Ultimate Team 允许 25 个。它们的请求与你的密钥一起计入[每日请求数](./api.md#rate-limits)。

## 助手读到的是你自己写的内容 {#your-own-writing}

预设名称、已保存运行记录的笔记和合集说明，都会作为数据原样返回给助手，与你写下的完全一致。ZTools 会向助手说明这一点。不过，如果你把别处的文字粘贴到笔记中，之后读取该笔记的助手也会读到那段文字。

## 致 MCP 客户端开发者 {#for-mcp-client-developers}

服务器在上述地址通过 Streamable HTTP 提供 MCP。没有令牌时，它返回 `401`，并附带 `WWW-Authenticate` 标头，指向其受保护资源元数据：

```text
https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp/.well-known/oauth-protected-resource
```

授权服务器为 `https://luzmtjynzrxwqwzlswjq.supabase.co/auth/v1`，支持动态客户端注册和 PKCE。工具命名为 `list_<resource>`、`get_<resource>`、`create_<resource>`、`update_<resource>` 和 `prepare_delete_<resource>`，资源见 [API](./api.md)。对于你自己运行的客户端，访问密钥也可以用作 Bearer 令牌。
