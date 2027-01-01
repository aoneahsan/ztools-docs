---
id: webhooks
title: "‏ZTools ویب ہُک"
description: "‏ZTools ویب ہُک کا ہر واقعہ اور اس کا مواد، Node اور Python میں Standard Webhooks کے دستخط کیسے جانچیں، اور دوبارہ کوشش، روکنا اور بند ہونا کیسے کام کرتے ہیں۔"
sidebar_label: "ویب ہُک"
sidebar_position: 4
topics: [developers, webhooks, standard-webhooks]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# ویب ہُک

**جیسے ہی کچھ بدلے، مثلاً آپ کا کوئی QR کوڈ اسکین ہو، ZTools آپ کے سرور کو دستخط شدہ پیغام بھیجتا ہے۔** ہر پیغام پر [Standard Webhooks](https://www.standardwebhooks.com/) کے دستخط ہوتے ہیں، اس لیے آپ کا سرور ثابت کر سکتا ہے کہ یہ ZTools سے آیا اور راستے میں بدلا نہیں گیا۔ پتے **اکاؤنٹ**، پھر [**دوسری ایپس**](https://ztools.zaions.com/account/other-apps) میں **ویب ہُک** کے نیچے شامل ہوتے ہیں۔

ہر تبدیلی پر واقعہ بھیجا جاتا ہے، چاہے وہ آپ نے ایپ میں کی ہو، Android پر، رسائی کی کلید سے یا کسی معاون کے ذریعے۔

## پتا شامل کرنا {#adding-an-address}

1. **ویب ہُک شامل کریں** چنیں۔
2. **اس پتے پر بھیجیں** کے نیچے پتا پیسٹ کریں۔
3. جو واقعات بھیجنے ہیں ان پر **یہ واقعات بھیجیں** کے نیچے نشان لگائیں۔
4. **لکھا ہوا مواد بھی شامل کریں** بند رہنے دیں، سوائے اس کے کہ آپ کے سرور کو مواد چاہیے (دیکھیں [نیچے](#what-a-delivery-carries))۔
5. **ویب ہُک شامل کریں** چنیں، پھر دستخط کا خفیہ کوڈ کاپی کریں۔ یہ `whsec_` سے شروع ہوتا ہے۔

پتا ایسا ہونا چاہیے جس تک انٹرنیٹ سے پہنچا جا سکے:

- صرف `https`، پورٹ 443 یا 8443 پر۔
- پتے میں نام یا پاس ورڈ نہیں۔ اس کے بجائے دستخط جانچیں۔
- نجی نیٹ ورک، لوکل ہوسٹ یا ZTools کا پتا نہیں۔ پتا شامل کرتے وقت جانچا جاتا ہے اور پھر ہر پیغام پر، اور ری ڈائریکٹ پر آگے نہیں جایا جاتا۔

پتا شامل ہونے پر ہم آپ کو ای میل کرتے ہیں۔

## واقعات {#events}

| واقعہ | کب |
|---|---|
| `favorite.added` | کوئی ٹول دل کے نشان سے محفوظ ہوا |
| `favorite.removed` | کوئی ٹول پسندیدہ سے ہٹا |
| `preset.created` | کوئی محفوظ ترتیب بنی |
| `preset.updated` | کسی محفوظ ترتیب کا نام یا مواد بدلا |
| `preset.deleted` | کوئی محفوظ ترتیب ہٹائی گئی |
| `history.saved` | ٹول کا استعمال سابقہ ریکارڈ میں محفوظ ہوا |
| `history.deleted` | سابقہ ریکارڈ سے کوئی اندراج ہٹایا گیا |
| `collection.created` | کوئی مجموعہ بنا |
| `collection.updated` | ٹولز شامل ہوئے، ہٹائے گئے یا ان کا نام بدلا |
| `collection.deleted` | کوئی مجموعہ ہٹایا گیا |
| `workflow.created` | کوئی ورک فلو بنا |
| `workflow.updated` | کسی ورک فلو کے مراحل بدلے |
| `workflow.deleted` | کوئی ورک فلو ہٹایا گیا |
| `qr_code.created` | کوئی کوڈ بنا |
| `qr_code.updated` | اس کی منزل بدلی، یا اسے روکا گیا |
| `qr_code.scanned` | کسی نے آپ کا کوئی کوڈ اسکین کیا |
| `qr_code.deleted` | کوئی کوڈ ہٹایا گیا |
| `tracked_site.added` | اے آئی بوٹس کی گنتی کے لیے کوئی سائٹ شامل ہوئی |
| `tracked_site.removed` | کوئی سائٹ ہٹائی گئی |
| `notification.created` | آپ کے اِن باکس میں کوئی اطلاع پہنچی |
| `webhook.test` | آپ نے **آزمائشی واقعہ بھیجیں** چنا |

‏`.updated` والا واقعہ صرف تب بھیجا جاتا ہے جب آپ کی لکھی ہوئی کوئی چیز بدلے۔ ZTools کی اپنی گنتیاں، جیسے محفوظ ترتیب کتنی بار استعمال ہوئی، ورک فلو کتنی بار چلا یا کوڈ کتنی بار اسکین ہوا، یہ واقعہ نہیں بھیجتیں۔

## پیغام میں کیا ہوتا ہے {#what-a-delivery-carries}

ہر پیغام JSON مواد والا `POST` ہوتا ہے: واقعے کی `type`، وہ `timestamp` جب یہ ہوا، اور `data`۔ اس مثال میں دستخط فرضی ہیں؛ اصلی دستخط آپ کے خفیہ کوڈ سے جانچنے پر درست نکلتے ہیں۔

**”لکھا ہوا مواد بھی شامل کریں“ بند ہو** تو `data` میں صرف چیز کی `id`، اس کا `name` اور `occurred_at` ہوتے ہیں۔ آپ کا لکھا ہوا کچھ بھی ZTools سے باہر نہیں جاتا:

```http
POST /hooks/ztools HTTP/1.1
Content-Type: application/json
User-Agent: ZTools-Webhooks/1.0
webhook-id: msg_4f1d2c3b5a6e4d7c8b9a0f1e2d3c4b5a
webhook-timestamp: 1795253405
webhook-signature: v1,K5oZfzN95Z9UVu1EsfQmfVNQhnkZ2pj9o9NDN/H/pI4=

{"type":"qr_code.scanned","timestamp":"2026-11-21T09:30:05.214Z","data":{"id":"scan_5521","name":"k7Qp2x","occurred_at":"2026-11-21T09:30:05.214Z"}}
```

ہر قسم کی چیز کے لیے `id` اور `name` کیا ہیں:

| واقعات | `data.id` | `data.name` |
|---|---|---|
| `favorite.*` | ٹول کی id | ٹول کی id |
| `preset.*`, `collection.*`, `workflow.*`, `tracked_site.*` | چیز کی id | اس کا نام |
| `history.*` | استعمال کی id | ٹول کی id |
| `qr_code.created`, `.updated`, `.deleted` | کوڈ | اس کا لیبل |
| `qr_code.scanned` | اسکین، `scan_<n>` کی صورت میں | وہ کوڈ جو اسکین ہوا |
| `notification.created` | اطلاع کی id | اس کا عنوان |
| `webhook.test` | کوئی نہیں: `data` یہ ہے: `{"message": "Test event"}` | |

**”لکھا ہوا مواد بھی شامل کریں“ آن ہو** تو `data` میں چیز کی فیلڈز بھی ہوتی ہیں، وہی جو [API](./api.md#your-ztools-data) واپس کرتا ہے: استعمال کا ان پٹ اور نتیجہ، نوٹس، محفوظ ترتیب کی سیٹنگز، QR کوڈ کی منزل، اور باقی سب۔ ہٹانے والے پیغام میں چیز ویسی ہی ہوتی ہے جیسی جانے سے ذرا پہلے تھی۔

اسے آن کرنے کے لیے تازہ سائن اِن چاہیے، اور اگر [دو مرحلوں والا سائن اِن](./two-step-sign-in.md) آن ہو تو آتھنٹیکیٹر ایپ کا کوڈ بھی، کیونکہ اس کے بعد جو آپ لکھتے ہیں وہ اس پتے پر جاتا ہے۔ ہر پتے کا اپنا انتخاب رہتا ہے؛ سطر پر **لکھا ہوا مواد شامل ہے۔** یا **صرف IDs اور نام۔** لکھا ہوتا ہے۔

ایک ہی واقعہ کسی پتے پر ایک سے زیادہ بار پہنچ سکتا ہے، مثلاً وقت ختم ہو جانے کے بعد۔ ایک واقعے کی ہر دوبارہ کوشش پر `webhook-id` وہی رہتی ہے، اس لیے اسے محفوظ کریں اور جسے نمٹا چکے ہوں اسے چھوڑ دیں۔

## جانچنا کہ پیغام ZTools سے آیا ہے {#checking-a-delivery}

دستخط `v1,` اور `<webhook-id>.<webhook-timestamp>.<body>` کا base64 میں لکھا HMAC-SHA256 ہے، جس کی کلید آپ کا خفیہ کوڈ ہے: `whsec_` کے بعد والا حصہ، base64 سے ڈی کوڈ کیا ہوا۔ جب دو خفیہ کوڈ دستخط کر رہے ہوں تو `webhook-signature` میں ایک سے زیادہ دستخط ہو سکتے ہیں، بیچ میں خالی جگہ کے ساتھ (دیکھیں [خفیہ کوڈ بدلنا](#replacing-the-secret))؛ ان میں سے کوئی ایک بھی مل جائے تو پیغام قبول کریں۔

جانچ کے تین اصول:

- **اصل مواد** استعمال کریں، بائٹ بہ بائٹ۔ جو JSON پارس کر کے دوبارہ لکھا گیا ہو اس کے دستخط نہیں ملیں گے۔
- جو `webhook-timestamp` آپ کی گھڑی سے 5 منٹ سے زیادہ دور ہو اسے رد کریں، تاکہ کوئی پرانا پیغام دوبارہ نہ چلایا جا سکے۔
- موازنہ ایسے کریں کہ ہر بار برابر وقت لگے (constant time)۔

‏[Standard Webhooks کی کوئی بھی لائبریری](https://github.com/standard-webhooks/standard-webhooks) یہ تینوں کام کرتی ہے۔ اس کے بغیر:

### ‏Node میں {#node}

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

### ‏Python {#python}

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

دونوں نمونے اسی سائنر سے جانچے گئے جو ZTools استعمال کرتا ہے، ایک خفیہ کوڈ کے ساتھ بھی اور دو کے ساتھ بھی۔

## جواب دینا، دوبارہ کوشش اور بند ہونا {#answering-retries-and-turning-off}

‏10 سیکنڈ کے اندر کسی بھی `2xx` سے جواب دیں، پھر سست کام کریں۔ کوئی اور جواب، یا وقت پر جواب نہ آنا، ناکام کوشش ہے۔

‏ZTools دوبارہ کوشش 5 سیکنڈ، 5 منٹ، 30 منٹ، 2 گھنٹے، 5 گھنٹے، 10 گھنٹے اور پھر 10 گھنٹے بعد کرتا ہے: تقریباً 27 گھنٹوں میں آٹھ کوششیں، ہر بار اسی `webhook-id` کے ساتھ۔ آخری کے بعد پیغام رک جاتا ہے، اور آپ اسے لاگ سے دوبارہ بھیج سکتے ہیں۔

- جواب `410 Gone` پتے کو فوراً بند کر دیتا ہے۔
- جو پتا 5 دن تک ناکام ہوتا رہے اسے بند کر دیا جاتا ہے۔

دونوں صورتوں میں ہم آپ کو آخری خرابی ای میل کرتے ہیں، اور سطر پر **ناکامی کے بعد بند ہو گیا** لکھا ہوتا ہے۔ اس دوران کے واقعات نہیں بھیجے جاتے۔ اپنا سرور ٹھیک کریں، پھر **دوبارہ آن کریں** چنیں۔

## پتا سنبھالنا {#managing-an-address}

- **آزمائشی واقعہ بھیجیں** فوراً اس پتے پر `webhook.test` بھیجتا ہے۔
- **ہم نے کیا بھیجا** پیغاموں کا لاگ ہے: کب، کون سا واقعہ، آپ کے سرور نے کیا جواب دیا، کتنا وقت لگا اور یہ کون سی کوشش تھی۔ ناکام پیغام پر لکھا ہوتا ہے کہ دوبارہ کوشش کب ہو گی؛ **دوبارہ بھیجیں** اسے ایک بار اور بھیجتا ہے۔
- **روکیں** بھیجنا روک دیتا ہے، جب تک آپ **دوبارہ چلائیں** نہ چنیں۔
- **ہٹائیں**، پھر دوبارہ دبائیں، اور اس کے بعد کچھ نہیں بھیجا جاتا۔

### خفیہ کوڈ دکھانا اور بدلنا {#replacing-the-secret}

**خفیہ کوڈ دکھائیں** سائن اِن کے 10 منٹ کے اندر چلتا ہے، [رسائی کی کلید](./access-keys.md#showing-a-key-again) کی طرح۔

**خفیہ کوڈ بدلیں**، پھر دوبارہ دبائیں، تو نیا کوڈ بن جاتا ہے۔ اگلے 24 گھنٹے دونوں خفیہ کوڈ ہر پیغام پر دستخط کرتے ہیں، اس لیے `webhook-signature` میں دو دستخط ہوتے ہیں اور آپ کے سرور کو بدلنے کے لیے ایک دن ملتا ہے۔ پھر صرف نیا دستخط کرتا ہے۔

## کتنی کلیدیں رکھی جا سکتی ہیں {#how-many-you-can-have}

مفت پلان پر ویب ہُک کے 3 پتوں کی اجازت ہے۔ ZTools Pro، ‏Growth Pro اور Growth Pro Team پر 20؛ ‏Growth Ultimate اور Growth Ultimate Team پر 40۔ پیغام آپ کی روزانہ کی درخواستوں میں نہیں گنے جاتے۔
