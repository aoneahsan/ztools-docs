---
id: api
title: "ZTools API 接口"
description: "ZTools REST API：基础 URL、Authorization 标头、响应结构、错误、游标分页、速率限制，以及每种资源的 curl 示例。"
sidebar_label: "API"
sidebar_position: 2
topics: [developers, api, rest, openapi]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# ZTools API 接口

**ZTools API 是针对你自己的 ZTools 数据的 JSON REST API。** 每个请求都带有一个[访问密钥](./access-keys.md)，并发送到同一个基础 URL：

```text
https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1
```

机器可读的说明是 [OpenAPI 文档](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.json)（另有 [Markdown](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.md) 版）。它无需密钥，并且与 API 使用同一份字段列表生成。下面的示例先设置两个 shell 变量：

```bash
export ZTOOLS_API="https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1"
export ZTOOLS_KEY="zt_pat_…"   # from Account → Other apps
```

## 为请求授权 {#signing-requests}

以 Bearer 令牌的形式发送密钥：

```bash
curl "$ZTOOLS_API/presets" -H "Authorization: Bearer $ZTOOLS_KEY"
```

请求以你的身份操作。它看到的数据行与你在 ZTools 中看到的完全相同，并且仅限密钥已勾选的部分。API 也接受你所连接应用的登录令牌；助手通常改用 [MCP](./assistants.md) 访问 ZTools。

请求体为 JSON，使用 `Content-Type: application/json`，最大 64 KB。资源未列出的字段会被拒绝，绝不会被忽略。

## 返回的内容 {#what-comes-back}

单个项目在 `data` 中返回：

```json
{ "data": { "id": "3d0c7f52-9b1e-4f0a-8c6d-51a2e7b04f19", "name": "Brand colors", "tool_ids": ["color-picker", "contrast-checker"] } }
```

列表以分页形式返回，并带有 `meta`：

```json
{ "data": [ { "id": "…" }, { "id": "…" } ], "meta": { "next_cursor": "eyJyIjoi…", "limit": 20 } }
```

创建操作返回 `201` 和新项目。删除操作返回没有响应体的 `204`；如果由助手发起，则返回 `202`（见[删除](#removing)）。

## 错误 {#errors}

所有错误的结构都相同。`message` 是可以直接显示给用户的一句话；给我们写信时，请注明 `correlation_id`。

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

| 状态 | `code` | 何时发生 |
|---|---|---|
| 400 | `invalid_request` | 字段缺失、不允许或格式错误（`details.issues` 逐一列出），请求体不是 JSON，或游标已过期 |
| 401 | `invalid_token` | 没有密钥，或密钥错误、已过期或已删除 |
| 403 | `scope_required` | 密钥没有勾选此权限。`details.scope` 注明所需的勾选项 |
| 404 | `not_found` | 你的账号中没有该 ID 的内容，包括他人的 ID 和格式错误的 ID |
| 405 | `method_not_allowed` | 地址存在，但不支持此方法，例如对 `/teams` 发送 `POST` |
| 409 | `conflict` | 内容已存在，例如已经收藏的工具 |
| 413 | `payload_too_large` | 请求体超过 64 KB |
| 429 | `rate_limited` | 请求过多。请等待 `Retry-After` 所示的秒数 |
| 500 | `internal` | 我们这边出了问题 |

## 结果分页 {#pages-of-results}

列表默认返回 20 个项目，可用 `limit` 指定 1 到 50 个。如果还有更多，`meta.next_cursor` 中会有一个游标；用相同的查询把它作为 `cursor` 传回。值为 `null` 时，表示已全部返回。

```bash
curl "$ZTOOLS_API/history?limit=50" -H "Authorization: Bearer $ZTOOLS_KEY"
curl "$ZTOOLS_API/history?limit=50&cursor=eyJyIjoi…" -H "Authorization: Bearer $ZTOOLS_KEY"
```

游标有效期为 15 分钟，只适用于生成它的那个查询。过期后，请不带游标重新开始。

每个列表都有固定的排序，在下文各资源中注明。少数列表支持筛选，写法为 `field.eq=value`。

## 速率限制 {#rate-limits}

- **每分钟 120 次请求**，按每个密钥或助手计算，这样失控的循环会及早停下。
- **每日请求数**按你个人计算，所有密钥和助手合计：免费版 5,000 次，ZTools Pro、Growth Pro 和 Growth Pro Team 50,000 次，Growth Ultimate 和 Growth Ultimate Team 100,000 次。每天在 UTC 零点重新开始。

响应带有 `RateLimit-Limit`、`RateLimit-Remaining` 和 `RateLimit-Reset`（两项限制中较紧的一项还有多少秒重新开始）。`429` 还会附带 `Retry-After`。被拒绝的请求仍会计数，因此不停地重试只会一直被拒绝。

## 删除 {#removing}

使用勾选了**删除**的密钥时，`DELETE` 会立即删除项目并返回 `204`。

助手请求删除内容时，不会立即删除任何东西。API 返回 `202`：

```json
{
  "data": {
    "status": "pending_confirmation",
    "confirm_url": "https://ztools.zaions.com/developers/confirm/8a41c0d2-7e5b-4f3a-9c18-0b6d2e9f7a35",
    "expires_at": "2026-11-21T09:40:00.000Z"
  }
}
```

你打开链接，查看它包含的内容和会一并删除的内容，然后选择**删除**或**保留**。请求在 10 分钟后过期，届时不会删除任何内容。详情见[助手](./assistants.md#removing-waits-for-your-yes)。

## 你的 ZTools 数据 {#your-ztools-data}

每个部分用 `:read` 勾选项读取，用 `:write` 创建和修改，用 `:delete` 删除。

### 收藏 {#favorites}

你点过心形收藏的工具，按你自己的顺序排列（`sort_order`）。收藏的 ID 就是工具的 ID，即它在 ZTools 地址中的那一个。

| | |
|---|---|
| 地址 | `GET /favorites` · `POST /favorites` · `GET`, `PATCH`, `DELETE /favorites/{tool_id}` |
| 字段 | `id`, `tool_id`, `sort_order`, `added_at`, `updated_at` |
| 你发送的内容 | `tool_id`（必填）、`sort_order` |

```bash
curl -X POST "$ZTOOLS_API/favorites" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"tool_id": "json-formatter"}'

curl -X DELETE "$ZTOOLS_API/favorites/json-formatter" -H "Authorization: Bearer $ZTOOLS_KEY"
```

### 预设 {#presets}

你保存并命名的工具设置，最近修改的在前。`data` 保存工具存储的设置；`usage_count` 由 ZTools 计数。预设所属的工具在创建时确定，不能更改。

| | |
|---|---|
| 地址 | `GET /presets` · `POST /presets` · `GET`, `PATCH`, `DELETE /presets/{id}` |
| 筛选 | `tool_id.eq` |
| 字段 | `id`, `tool_id`, `name`, `description`, `tags`, `data`, `usage_count`, `created_at`, `updated_at` |
| 你发送的内容 | `tool_id`、`name`、`data`（创建时均为必填）、`description`、`tags` |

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

`data` 中的键由各工具决定，每个工具都不同。编写之前，先读取一个你在 ZTools 中创建的预设，看看它的结构。

### 历史记录和标签 {#history-and-tags}

你保存的工具运行记录，最新的在前（`ran_at`）。运行记录的 `input`、`output` 和 `options` 在保存时确定。之后与应用中一样，只有 `note`、`tags`、`is_pinned` 和 `is_archived` 可以修改。历史记录标签有自己的列表，按名称排序。

| | |
|---|---|
| 地址 | `GET /history` · `POST /history` · `GET`, `PATCH`, `DELETE /history/{id}` · `GET /history_tags` · `POST /history_tags` · `GET`, `PATCH`, `DELETE /history_tags/{id}` |
| 历史记录字段 | `id`, `tool_id`, `input`, `output`, `options`, `operation`, `processing_ms`, `note`, `tags`, `is_pinned`, `is_archived`, `ran_at`, `updated_at` |
| 标签字段 | `id`, `name`, `color`, `created_at`, `updated_at` |
| 你发送的内容 | 历史记录：`tool_id`（必填），以及 `input`、`output`、`options`、`operation`、`processing_ms`、`note`、`tags`、`is_pinned`、`is_archived` 中的任意几项 · 标签：`name`（必填）、`color` |

```bash
curl -X PATCH "$ZTOOLS_API/history/5c9e0a1b-2d3f-4a5b-8c7d-6e9f0a1b2c3d" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"note": "Invoice export for October", "is_pinned": true}'
```

### 合集 {#collections}

你为同一类事情归在一起的工具，按你自己的顺序排列。`tool_ids` 按 ID 列出工具。

| | |
|---|---|
| 地址 | `GET /collections` · `POST /collections` · `GET`, `PATCH`, `DELETE /collections/{id}` |
| 字段 | `id`, `name`, `description`, `icon`, `color`, `tool_ids`, `sort_order`, `created_at`, `updated_at` |
| 你发送的内容 | `name`（必填）、`description`、`icon`、`color`、`tool_ids`、`sort_order` |

```bash
curl -X POST "$ZTOOLS_API/collections" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Brand colors", "tool_ids": ["color-picker", "contrast-checker"]}'
```

删除合集只会删除分组，其中的工具仍然保留。

### 工作流 {#workflows}

你搭建的工具链，最近修改的在前。`nodes` 保存各个步骤及其设置，`edges` 说明一个步骤的输出如何传给下一步。`run_count` 由 ZTools 计数。设置 `is_public` 后，任何拥有链接的人都可以打开并复制它，与在应用中分享一样。这里只包含你自己的工作流。

| | |
|---|---|
| 地址 | `GET /workflows` · `POST /workflows` · `GET`, `PATCH`, `DELETE /workflows/{id}` |
| 字段 | `id`, `name`, `description`, `nodes`, `edges`, `is_public`, `author_name`, `run_count`, `created_at`, `updated_at` |
| 你发送的内容 | `name`、`nodes`、`edges`（创建时均为必填）、`description`、`is_public`、`author_name` |

```bash
curl -X PATCH "$ZTOOLS_API/workflows/0e4a8b2c-6d1f-4c3e-a5b7-9f8e7d6c5b4a" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Resize, compress, rename"}'
```

### 动态二维码及其扫描记录 {#dynamic-qr-codes}

你的动态二维码，最新的在前。二维码的 ID 就是其图片所打开短链接中的代码。`destination` 是扫描后前往的地方，为 `http` 或 `https` 地址；关闭 `is_active` 会暂停该二维码，扫描时改为显示一条提示。`scan_count` 和 `last_scan_at` 由 ZTools 维护。

扫描记录只读，最新的在前，可用 `code.eq` 按二维码筛选。每条记录包含扫描时间，以及大致的地点和设备。ZTools 不存储 IP 地址。

| | |
|---|---|
| 地址 | `GET /qr_codes` · `POST /qr_codes` · `GET`, `PATCH`, `DELETE /qr_codes/{code}` · `GET /qr_scans` |
| 二维码字段 | `id`, `label`, `destination`, `is_active`, `scan_count`, `last_scan_at`, `created_at`, `updated_at` |
| 扫描记录字段 | `id`, `code`, `scanned_at`, `country`, `region`, `city`, `device`, `os`, `browser`, `referer_host` |
| 你发送的内容 | `destination`（必填）、`label`、`is_active` |

把已印刷的二维码指向新的地址：

```bash
curl -X PATCH "$ZTOOLS_API/qr_codes/k7Qp2x" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"destination": "https://example.com/menu-winter"}'
```

读取它最近的扫描记录：

```bash
curl "$ZTOOLS_API/qr_scans?code.eq=k7Qp2x&limit=50" -H "Authorization: Bearer $ZTOOLS_KEY"
```

删除二维码会一并删除其扫描记录，已印刷的副本也不再跳转。

### 监测的网站 {#tracked-sites}

你用来统计 AI 爬虫访问的网站，最新的在前。`site_key` 是可见度像素中的密钥，由 ZTools 生成。每日的爬虫计数只保留在应用中。

| | |
|---|---|
| 地址 | `GET /tracked_sites` · `POST /tracked_sites` · `GET`, `PATCH`, `DELETE /tracked_sites/{id}` |
| 字段 | `id`, `name`, `url`, `site_key`, `created_at` |
| 你发送的内容 | `name`、`url`（均为必填） |

```bash
curl -X POST "$ZTOOLS_API/tracked_sites" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Shop", "url": "https://shop.example.com"}'
```

### 偏好设置 {#preferences}

每个区域对应一个设置对象：`accessibility`、`i18n`、`appTheme`、`pushNotifications` 和 `notifications`。ID 就是区域的名称。偏好设置可以读取和修改，但从不删除。

| | |
|---|---|
| 地址 | `GET /preferences` · `POST /preferences` · `GET`, `PATCH /preferences/{area}` |
| 字段 | `id`, `key`, `value`, `updated_at` |
| 你发送的内容 | 创建时发送 `key` 和 `value`；修改时发送 `value` |

```bash
curl "$ZTOOLS_API/preferences/appTheme" -H "Authorization: Bearer $ZTOOLS_KEY"
```

`value` 是应用保存的该区域设置。要更改某一项设置，请先读取该区域，修改那一个键，再把整个对象作为 `value` 发回。

### 通知 {#notifications}

你的 ZTools 收件箱，最新的在前。你可以阅读、把项目标为已读或未读，以及清空。通知由 ZTools 写入，API 不能创建。

| | |
|---|---|
| 地址 | `GET /notifications` · `GET`, `PATCH`, `DELETE /notifications/{id}` |
| 字段 | `id`, `type`, `title`, `body`, `priority`, `severity`, `action_url`, `action_text`, `source`, `expires_at`, `read_at`, `created_at` |
| 你发送的内容 | `read_at`：填入时间表示标为已读，`null` 表示标为未读 |

```bash
curl -X PATCH "$ZTOOLS_API/notifications/9a8b7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"read_at": "2026-11-21T09:30:00Z"}'
```

## 共享内容，只读 {#shared-read-only}

这些内容涉及他人，因此无论密钥如何设置，从 ZTools 外部都只能读取：`POST`、`PATCH` 或 `DELETE` 会返回 `405`。它们都需要勾选**读取团队和共享内容**（`shared:read`），并且都用 `GET /<name>` 获取一页，用 `GET /<name>/{id}` 获取单个项目。

| 地址 | 包含的内容 | 排序 |
|---|---|---|
| `/teams` | 你拥有或加入的团队：`name`、`seats`、`is_owner` | 名称 |
| `/team_members` | 每个团队的成员，包含 `display_name`、`role` 和 `is_you`。没有邮箱或照片。用 `team_id.eq` 筛选 | 加入时间 |
| `/workspaces` | 你的仪表盘工作区，包含 `name`，以及哪一个是默认。不含布局 | 最近修改 |
| `/shared_links` | 你分享的工具结果：链接 ID、工具、标题、可见性、打开次数和过期时间。不含链接打开的内容 | 最新 |
| `/shared_documents` | 你通过链接分享的法律文档，包含打开和导出次数。不含文档正文 | 最新 |
| `/comments` | 你在共享工具内容上写的评论 | 最新 |
| `/reviews` | 你为 ZTools 工具写的评价，包含评分和“有帮助”计数 | 最新 |
| `/review_votes` | 你标为 `helpful` 或 `not-helpful` 的评价 | 最新 |
| `/product_votes` | 你投了 `up` 或 `down` 的产品 | 最新 |
| `/blog_posts` | ZTools 博客已发布的文章：标题、摘要、标签和 `url`。正文在 `url` 处 | 最新 |

```bash
curl "$ZTOOLS_API/team_members?team_id.eq=2b6f9d3e-1a4c-4e7b-8f0a-3c5d7e9f1b2a" \
  -H "Authorization: Bearer $ZTOOLS_KEY"
```

## 你的方案和用量 {#your-plan-and-use}

每个密钥和助手都可以读取这些内容，无需勾选（`account:read`）。

| 地址 | 包含的内容 |
|---|---|
| `GET /account` | 单个项目：ZTools 判定的 `plan`、`ztools_pro`、试用方案（如有）及其结束时间、方案的 `limits`（`null` 表示不限），以及 `other_apps`：密钥、每日请求数、Webhook 地址和助手这四项限额，并附今日请求数 |
| `GET /usage` | Growth Suite 按月、按限额统计的用量，你的或你团队的，最新月份在前 |
| `GET /token` | 此请求所用的密钥是什么，以及拥有哪些权限范围（[示例](./access-keys.md#checking-what-a-key-can-do)） |

```bash
curl "$ZTOOLS_API/account" -H "Authorization: Bearer $ZTOOLS_KEY"
```

付款、结账和账单 ID 绝不会出现在这里。

## API 从不提供的内容 {#what-the-api-never-serves}

Speak 录音和语音笔记、AI 助手对话、Growth Suite 服务商密钥、付款、你的邮箱和 Google 登录、两步登录、访问密钥、Webhook 密钥和连接本身、管理后台，以及其他人的私有数据。无论密钥如何勾选，都没有任何地址能访问它们。
