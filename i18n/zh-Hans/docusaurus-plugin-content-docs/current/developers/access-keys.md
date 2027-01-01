---
id: access-keys
title: "ZTools 访问密钥"
description: "为 ZTools API 创建访问密钥，选择它可以读取、修改或删除什么，之后还能显示、替换或删除它。密钥只能访问你自己的 ZTools 数据。"
sidebar_label: "访问密钥"
sidebar_position: 1
topics: [developers, api, access-keys]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# 访问密钥

**访问密钥让脚本、电子表格或你自己的应用以你的身份使用 [ZTools API](./api.md)，范围仅限你勾选的内容。** 密钥形如 `zt_pat_…`。在**账号**的[**其他应用**](https://ztools.zaions.com/account/other-apps)中，于**访问密钥**下创建。

## 创建密钥 {#making-a-key}

1. 打开**其他应用**，选择**创建密钥**。
2. 按用途命名，例如“二维码扫描数据到我的表格”，以后要删除时就能认出来。
3. 勾选它可以做什么。ZTools 数据的每个部分（收藏、预设、历史记录和标签、合集、工作流、动态二维码、监测的网站、偏好设置、通知）都有**读取**、**修改**和**删除**三个勾选框。偏好设置不可删除，因此这一部分没有“删除”。
4. 如果密钥需要访问你的团队、工作区、分享的链接和文档，或你的公开内容，请勾选**读取团队和共享内容**。无论怎样勾选，这些内容都只能读取。
5. 选择有效期：30、90 或 365 天，或**永不过期**。
6. 选择**创建密钥**，然后复制它。

每个密钥都可以读取你的方案、限额和今日用量，无需勾选。

**只有仅供读取的密钥才能永不过期。** 能修改或删除内容的密钥会在 30、90 或 365 天后过期。API 会拒绝带有修改权限却没有到期日的密钥。

## 每个勾选项能访问什么 {#what-each-tick-reaches}

| 部分 | 涵盖的内容 | API 地址 |
|---|---|---|
| 收藏 | 点过心形收藏的工具 | `/favorites` |
| 预设 | 你保存并命名的工具设置 | `/presets` |
| 历史记录和标签 | 你运行过的内容，以及笔记、置顶和标签 | `/history`, `/history_tags` |
| 合集 | 为同一类事情归在一起的工具 | `/collections` |
| 工作流 | 你搭建的工具链及其运行次数 | `/workflows` |
| 动态二维码 | 你的二维码、它们指向哪里，以及扫描记录 | `/qr_codes`、`/qr_scans`（扫描记录只读） |
| 监测的网站 | 你用来统计 AI 爬虫访问的网站 | `/tracked_sites` |
| 偏好设置 | 主题、语言、无障碍和通知设置 | `/preferences` |
| 通知 | 你的收件箱：阅读、标为已读、清空 | `/notifications` |
| 读取团队和共享内容 | 团队、成员、工作区、分享的链接和文档、评论、评价、投票、博客 | [共享内容，只读](./api.md#shared-read-only) |

在 API 中，这些勾选项对应权限范围，例如 `presets:read`、`presets:write` 和 `presets:delete`，共享内容则为 `shared:read`。超出范围的请求会收到 `403`，并附上所需的权限范围。

## 再次显示密钥 {#showing-a-key-again}

ZTools 在创建密钥时显示一次。登录后 10 分钟内可以再次显示：在它所在的行选择**显示密钥**。如果登录已超过这个时间，该行会显示**重新登录后显示**。重新使用 Google 登录（开启[两步登录](./two-step-sign-in.md)时，还需输入身份验证器应用中的验证码），就会直接回到同一行。

ZTools 团队中没有人能看到密钥。管理后台只显示密钥的名称和开头几个字符。

## 替换密钥 {#replacing-a-key}

选择**替换**，然后再按一次。ZTools 会生成名称和勾选项都相同的新密钥，旧密钥还能继续使用 24 小时，让你的脚本有一天时间切换。如果旧密钥有到期日，新密钥会在替换之日起 90 天后过期；**永不过期**的密钥则由另一个永不过期的密钥代替。旧密钥所在的行会显示**已替换 · 可用至**及相应时间。替换密钥时，我们会给你发送邮件。

## 删除密钥 {#removing-a-key}

选择**删除**，然后再按一次。密钥立即失效，之后使用它的请求会收到 `401`。

## 查看密钥的权限 {#checking-what-a-key-can-do}

询问 API 即可。`GET /token` 会返回凭据类型、你的账号 ID 和它拥有的权限范围：

```bash
curl https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/token \
  -H "Authorization: Bearer $ZTOOLS_KEY"
```

```json
{
  "data": {
    "kind": "pat",
    "user_id": "6f1c2a7e-0b3d-4c55-9a1e-2f8d7c4b9e10",
    "client_id": null,
    "scopes": ["account:read", "qr_codes:read", "qr_codes:write"]
  }
}
```

“其他应用”中的每一行还会显示密钥的创建时间、上次使用时间和过期时间。

## 可以有多少个密钥 {#how-many-you-can-have}

免费版允许 5 个密钥。ZTools Pro、Growth Pro 和 Growth Pro Team 允许 25 个；Growth Ultimate 和 Growth Ultimate Team 允许 50 个。达到上限时，请删除一个密钥，或[查看名额更多的方案](https://ztools.zaions.com/growth/pricing)。所有限额见[概览](./index.md#limits-on-each-plan)。

不要把密钥放进你分享的代码或公开的代码仓库。在你删除之前，任何持有它的人都能执行它被勾选的操作。
