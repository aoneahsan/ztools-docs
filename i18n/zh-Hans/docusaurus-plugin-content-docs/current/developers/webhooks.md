---
id: webhooks
title: "ZTools Webhook"
description: "ZTools 的每种 Webhook 事件及其载荷，如何在 Node 和 Python 中验证 Standard Webhooks 签名，以及重试、暂停和关闭的工作方式。"
sidebar_label: "Webhook"
sidebar_position: 4
topics: [developers, webhooks, standard-webhooks]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# Webhook

**一有变化，例如有人扫描了你的二维码，ZTools 就会立即向你的服务器发送带签名的消息。** 每条消息都按 [Standard Webhooks](https://www.standardwebhooks.com/) 签名，你的服务器可以据此证明它来自 ZTools，且途中没有被更改。在**账号**的[**其他应用**](https://ztools.zaions.com/account/other-apps)中，于 **Webhook** 下添加地址。

无论更改来自应用、Android、访问密钥还是助手，每次更改都会触发事件。

## 添加地址 {#adding-an-address}

1. 选择**添加 Webhook**。
2. 在**发送到此地址**下粘贴地址。
3. 在**发送这些事件**下勾选要发送的事件。
4. 除非你的服务器需要具体内容，否则请让**包含具体内容**保持关闭（见[下文](#what-a-delivery-carries)）。
5. 选择**添加 Webhook**，然后复制签名密钥。它以 `whsec_` 开头。

地址必须能从互联网访问：

- 仅限 `https`，端口为 443 或 8443。
- 地址中不能包含用户名或密码。请改为验证签名。
- 不能是私有网络、本地主机或 ZTools 的地址。添加时会检查地址，每次发送时还会再次检查，并且不会跟随重定向。

添加地址时，我们会给你发送邮件。

## 事件 {#events}

| 事件 | 何时发生 |
|---|---|
| `favorite.added` | 点心形收藏了一个工具 |
| `favorite.removed` | 从收藏中移除了一个工具 |
| `preset.created` | 保存了预设 |
| `preset.updated` | 重命名或修改了预设 |
| `preset.deleted` | 删除了预设 |
| `history.saved` | 工具运行记录已存入历史记录 |
| `history.deleted` | 删除了一条历史记录 |
| `collection.created` | 创建了合集 |
| `collection.updated` | 工具被添加、移除或重命名 |
| `collection.deleted` | 删除了合集 |
| `workflow.created` | 创建了工作流 |
| `workflow.updated` | 修改了工作流的步骤 |
| `workflow.deleted` | 删除了工作流 |
| `qr_code.created` | 创建了二维码 |
| `qr_code.updated` | 二维码的目标地址已更改，或已暂停 |
| `qr_code.scanned` | 有人扫描了你的二维码 |
| `qr_code.deleted` | 删除了二维码 |
| `tracked_site.added` | 添加了用于统计 AI 爬虫访问的网站 |
| `tracked_site.removed` | 删除了监测的网站 |
| `notification.created` | 收件箱收到一条通知 |
| `webhook.test` | 你选择了**发送测试事件** |

只有在你写的内容发生变化时，才会触发 `.updated` 事件。ZTools 自己的计数，例如预设的使用次数、工作流的运行次数或二维码的扫描次数，不会触发事件。

## 每次发送的内容 {#what-a-delivery-carries}

每次发送都是一个带 JSON 请求体的 `POST`：事件类型 `type`、发生时间 `timestamp`，以及 `data`。此示例中的签名是虚构的值；真实的签名可以用你的密钥验证。

**“包含具体内容”关闭时**，`data` 只包含项目的 `id`、`name` 和 `occurred_at`。你写的任何内容都不会离开 ZTools：

```http
POST /hooks/ztools HTTP/1.1
Content-Type: application/json
User-Agent: ZTools-Webhooks/1.0
webhook-id: msg_4f1d2c3b5a6e4d7c8b9a0f1e2d3c4b5a
webhook-timestamp: 1795253405
webhook-signature: v1,K5oZfzN95Z9UVu1EsfQmfVNQhnkZ2pj9o9NDN/H/pI4=

{"type":"qr_code.scanned","timestamp":"2026-11-21T09:30:05.214Z","data":{"id":"scan_5521","name":"k7Qp2x","occurred_at":"2026-11-21T09:30:05.214Z"}}
```

对于每种项目，`id` 和 `name` 分别是：

| 事件 | `data.id` | `data.name` |
|---|---|---|
| `favorite.*` | 工具的 ID | 工具的 ID |
| `preset.*`, `collection.*`, `workflow.*`, `tracked_site.*` | 项目的 ID | 它的名称 |
| `history.*` | 运行记录的 ID | 工具的 ID |
| `qr_code.created`, `.updated`, `.deleted` | 二维码的代码 | 它的标签 |
| `qr_code.scanned` | 扫描记录，形式为 `scan_<n>` | 被扫描的二维码代码 |
| `notification.created` | 通知的 ID | 它的标题 |
| `webhook.test` | 无：`data` 为 `{"message": "Test event"}` | |

**“包含具体内容”开启时**，`data` 还会带上项目的字段，与 [API](./api.md#your-ztools-data) 返回的相同：运行记录的输入和输出、笔记、预设的设置、二维码指向的地址，以及其余内容。删除事件会带上项目在删除前一刻的状态。

开启它需要重新登录；如果已开启[两步登录](./two-step-sign-in.md)，还需输入身份验证器应用中的验证码，因为从那时起，你写的内容会发送到该地址。每个地址都保留自己的选择，所在行会显示**包含具体内容**或**仅含 ID 和名称**。

同一事件可能会多次送达同一地址，例如在超时之后。同一事件的每次重试，`webhook-id` 都保持不变，因此请保存它，并跳过已经处理过的事件。

## 验证消息来自 ZTools {#checking-a-delivery}

签名由 `v1,` 和 `<webhook-id>.<webhook-timestamp>.<body>` 的 base64 编码 HMAC-SHA256 组成，所用的键是你的密钥：取 `whsec_` 之后的部分，并进行 base64 解码。两个密钥同时签名期间（见[替换密钥](#replacing-the-secret)），`webhook-signature` 可能包含多个签名，以空格分隔；只要其中任何一个匹配，就接受这次发送。

验证时的三条规则：

- 使用**原始请求体**，逐字节一致。解析后重新序列化的 JSON 不会匹配。
- 如果 `webhook-timestamp` 与你的时钟相差超过 5 分钟，请拒绝，以免旧消息被重放。
- 使用恒定时间比较。

任何 [Standard Webhooks 库](https://github.com/standard-webhooks/standard-webhooks)都能做到这三点。不使用库时：

### Node {#node}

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

两个示例都已用 ZTools 实际使用的签名程序核对过，包括一个密钥和两个密钥的情况。

## 响应、重试和关闭 {#answering-retries-and-turning-off}

请在 10 秒内返回任意 `2xx`，再处理耗时的工作。其他任何响应，或未及时响应，都算作一次失败。

ZTools 会在 5 秒、5 分钟、30 分钟、2 小时、5 小时、10 小时后重试，再过 10 小时重试最后一次：约 27 小时内共尝试八次，始终使用相同的 `webhook-id`。最后一次之后不再发送，你可以从日志中重新发送。

- 返回 `410 Gone` 会立即关闭该地址。
- 持续失败 5 天的地址会被关闭。

无论哪种情况，我们都会把最后一次的错误通过邮件发给你，所在行会显示**多次失败后已关闭**。那段时间的事件不会发送。修复服务器后，选择**重新开启**。

## 管理地址 {#managing-an-address}

- **发送测试事件**会立即向该地址发送 `webhook.test`。
- **我们发送的内容**是发送日志：时间、哪个事件、你的服务器如何响应、耗时多久，以及是第几次尝试。失败的发送会显示下次重试的时间；**重新发送**会再发送一次。
- **暂停**会停止发送，直到你选择**恢复**。
- 选择**删除**，然后再按一次，就不再发送任何内容。

### 显示和替换密钥 {#replacing-the-secret}

与[访问密钥](./access-keys.md#showing-a-key-again)一样，**显示密钥**在登录后 10 分钟内可用。

选择**替换密钥**，然后再按一次，即可生成新密钥。在接下来的 24 小时内，每次发送都由两个密钥签名，因此 `webhook-signature` 带有两个签名，你的服务器有一天时间切换。之后只由新密钥签名。

## 可以有多少个密钥 {#how-many-you-can-have}

免费版允许 3 个 Webhook 地址。ZTools Pro、Growth Pro 和 Growth Pro Team 允许 20 个；Growth Ultimate 和 Growth Ultimate Team 允许 40 个。Webhook 发送不计入你的每日请求数。
