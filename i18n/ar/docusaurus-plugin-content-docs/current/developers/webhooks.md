---
id: webhooks
title: "الويب هوك في ZTools"
description: "كل أحداث الويب هوك في ZTools وما تحمله، وكيف تتحقق من توقيع Standard Webhooks في Node وPython، وكيف تعمل إعادة المحاولة والإيقاف المؤقت والإيقاف."
sidebar_label: "الويب هوك"
sidebar_position: 4
topics: [developers, webhooks, standard-webhooks]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# الويب هوك

**يرسل ZTools رسالة موقّعة إلى خادمك لحظة تغيّر شيء ما، مثل مسح أحد رموز QR الخاصة بك.** كل رسالة موقّعة وفق [Standard Webhooks](https://www.standardwebhooks.com/)، فيستطيع خادمك إثبات أنها جاءت من ZTools ولم تتغير في الطريق. تضيف العناوين من **الحساب** ثم [**تطبيقات أخرى**](https://ztools.zaions.com/account/other-apps)، ضمن **الويب هوك**.

ينطلق الحدث عند كل تغيير، سواء أجريته في التطبيق أو على Android أو بمفتاح وصول أو عبر مساعد.

## إضافة عنوان {#adding-an-address}

1. اختر **إضافة ويب هوك**.
2. الصق العنوان تحت **الإرسال إلى هذا العنوان**.
3. حدد الأحداث المراد إرسالها تحت **إرسال هذه الأحداث**.
4. اترك **تضمين ما كُتب** غير مفعّل ما لم يكن خادمك يحتاج إلى المحتوى (راجع [أدناه](#what-a-delivery-carries)).
5. اختر **إضافة الويب هوك**، ثم انسخ سر التوقيع. يبدأ بـ `whsec_`.

يجب أن يصل الإنترنت إلى العنوان:

- ‏`https` فقط، على المنفذ 443 أو 8443.
- دون اسم أو كلمة مرور في العنوان. تحقق من التوقيع بدلًا من ذلك.
- لا شبكة خاصة ولا مضيف محلي ولا عنوان تابع لـ ZTools. يُفحص العنوان عند إضافته ومرة أخرى عند كل إرسال، ولا تُتّبع عمليات إعادة التوجيه.

نراسلك بالبريد الإلكتروني عند إضافة عنوان.

## الأحداث {#events}

| الحدث | متى |
|---|---|
| `favorite.added` | حُفظت أداة بعلامة القلب |
| `favorite.removed` | خرجت أداة من مفضلتك |
| `preset.created` | حُفظ إعداد محفوظ جديد |
| `preset.updated` | تغيّر اسم إعداد محفوظ أو محتواه |
| `preset.deleted` | أُزيل إعداد محفوظ |
| `history.saved` | حُفظ تشغيل أداة في السجل |
| `history.deleted` | أُزيل إدخال من السجل |
| `collection.created` | أُنشئت مجموعة |
| `collection.updated` | أُضيفت أدوات أو أُزيلت أو تغيّر الاسم |
| `collection.deleted` | أُزيلت مجموعة |
| `workflow.created` | بُني سير عمل |
| `workflow.updated` | تغيّرت خطوات سير عمل |
| `workflow.deleted` | أُزيل سير عمل |
| `qr_code.created` | أُنشئ رمز |
| `qr_code.updated` | تغيّرت وجهته أو أُوقف مؤقتًا |
| `qr_code.scanned` | مسح شخص أحد رموزك |
| `qr_code.deleted` | أُزيل رمز |
| `tracked_site.added` | أُضيف موقع لعدّ زيارات روبوتات الذكاء الاصطناعي |
| `tracked_site.removed` | أُزيل موقع |
| `notification.created` | وصل إشعار إلى صندوقك |
| `webhook.test` | اخترت **إرسال حدث تجريبي** |

لا ينطلق حدث `.updated` إلا عندما يتغير شيء كتبته. أما عدادات ZTools نفسه، مثل عدد استخدامات إعداد محفوظ أو مرات تشغيل سير عمل أو عمليات مسح رمز، فلا ترسل حدثًا.

## ما تحمله الرسالة {#what-a-delivery-carries}

كل رسالة هي `POST` بمحتوى JSON: ‏`type` نوع الحدث، و`timestamp` وقت حدوثه، و`data`. التوقيع في هذا المثال قيمة مختلقة، أما الحقيقي فيُتحقق منه بسرّك.

**عندما يكون «تضمين ما كُتب» غير مفعّل**، لا يحمل `data` إلا `id` العنصر و`name` الخاص به و`occurred_at`. ولا يغادر ZTools شيء مما كتبته:

```http
POST /hooks/ztools HTTP/1.1
Content-Type: application/json
User-Agent: ZTools-Webhooks/1.0
webhook-id: msg_4f1d2c3b5a6e4d7c8b9a0f1e2d3c4b5a
webhook-timestamp: 1795253405
webhook-signature: v1,K5oZfzN95Z9UVu1EsfQmfVNQhnkZ2pj9o9NDN/H/pI4=

{"type":"qr_code.scanned","timestamp":"2026-11-21T09:30:05.214Z","data":{"id":"scan_5521","name":"k7Qp2x","occurred_at":"2026-11-21T09:30:05.214Z"}}
```

معنى `id` و`name` لكل نوع من العناصر:

| الأحداث | `data.id` | `data.name` |
|---|---|---|
| `favorite.*` | معرّف الأداة | معرّف الأداة |
| `preset.*`, `collection.*`, `workflow.*`, `tracked_site.*` | معرّف العنصر | اسمه |
| `history.*` | معرّف التشغيل | معرّف الأداة |
| `qr_code.created`, `.updated`, `.deleted` | الرمز | تسميته |
| `qr_code.scanned` | عملية المسح، بالشكل `scan_<n>` | الرمز الذي مُسح |
| `notification.created` | معرّف الإشعار | عنوانه |
| `webhook.test` | لا شيء: `data` هو `{"message": "Test event"}` | |

**عندما يكون «تضمين ما كُتب» مفعّلًا**، يحمل `data` أيضًا حقول العنصر، وهي نفسها التي تعيدها [واجهة API](./api.md#your-ztools-data): مدخلات التشغيل وناتجه، والملاحظات، وإعدادات الإعداد المحفوظ، ووجهة رمز QR، وغيرها. وتحمل رسالة الإزالة العنصر كما كان قبل إزالته مباشرة.

يحتاج تفعيله إلى تسجيل دخول جديد، مع الرمز من تطبيق المصادقة عندما يكون [تسجيل الدخول بخطوتين](./two-step-sign-in.md) مفعّلًا، لأن ما تكتبه يذهب منذ تلك اللحظة إلى ذلك العنوان. ويحتفظ كل عنوان باختياره، ويقول الصف **يشمل ما كُتب.** أو **المعرّفات والأسماء فقط.**

قد يصل الحدث نفسه إلى عنوان أكثر من مرة، مثلًا بعد انتهاء المهلة. يبقى `webhook-id` نفسه في كل إعادة محاولة للحدث الواحد، فخزّنه وتخطَّ ما عالجته من قبل.

## التحقق من أن الرسالة جاءت من ZTools {#checking-a-delivery}

التوقيع هو `v1,` متبوعًا بناتج HMAC-SHA256 بترميز base64 للنص `<webhook-id>.<webhook-timestamp>.<body>`، والمفتاح هو سرّك: الجزء الذي بعد `whsec_` بعد فك ترميز base64. قد يحمل `webhook-signature` أكثر من توقيع، تفصل بينها مسافات، بينما يوقّع سرّان (راجع [استبدال السر](#replacing-the-secret))، فاقبل الرسالة عندما يتطابق أي منها.

ثلاث قواعد للتحقق:

- استخدم **المحتوى الخام**، بايتًا ببايت. لن يتطابق JSON الذي حُلّل وأُعيدت كتابته.
- ارفض أي `webhook-timestamp` يبعد أكثر من 5 دقائق عن ساعتك، حتى لا يُعاد إرسال رسالة قديمة.
- قارن في زمن ثابت.

أي [مكتبة Standard Webhooks](https://github.com/standard-webhooks/standard-webhooks) تفعل الثلاثة كلها. ودون مكتبة:

### في Node {#node}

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

جُرّب المثالان كلاهما على الموقّع الذي يستخدمه ZTools، بسرّ واحد وبسرّين.

## الرد وإعادة المحاولة والإيقاف {#answering-retries-and-turning-off}

أجب بأي رمز `2xx` خلال 10 ثوانٍ، ثم نفّذ العمل البطيء. وأي رد آخر، أو عدم الرد في الوقت المحدد، محاولة فاشلة.

يعيد ZTools المحاولة بعد 5 ثوانٍ و5 دقائق و30 دقيقة وساعتين و5 ساعات و10 ساعات ثم 10 ساعات أخرى: ثماني محاولات خلال نحو 27 ساعة، وبالمعرّف `webhook-id` نفسه دائمًا. بعد آخر محاولة يتوقف إرسال الرسالة، ويمكنك إعادة إرسالها من السجل.

- الرد `410 Gone` يوقف العنوان فورًا.
- يُوقَف العنوان الذي يستمر فشله 5 أيام.

في الحالتين نرسل إليك آخر خطأ بالبريد الإلكتروني، ويقول الصف **أُوقف بعد تعذّر الإرسال**. ولا تُرسل أحداث تلك الفترة. أصلح خادمك، ثم اختر **إعادة التشغيل**.

## إدارة عنوان {#managing-an-address}

- يرسل **إرسال حدث تجريبي** الحدث `webhook.test` إلى العنوان فورًا.
- **‏ما أرسلناه** هو سجل الإرسال: متى، وأي حدث، وكيف أجاب خادمك، وكم استغرق، ورقم المحاولة. وتذكر الرسالة الفاشلة متى تُعاد المحاولة، ويرسلها زر **إعادة الإرسال** مرة أخرى.
- يوقف **إيقاف مؤقت** الإرسال حتى تختار **استئناف**.
- اختر **إزالة** ثم اضغط ثانية، فلا يُرسل شيء بعد ذلك.

### إظهار السر واستبداله {#replacing-the-secret}

يعمل **إظهار السر** خلال 10 دقائق من تسجيل الدخول، مثل [مفتاح الوصول](./access-keys.md#showing-a-key-again).

اختر **استبدال السر** ثم اضغط ثانية، فيُنشأ سر جديد. ويوقّع السرّان معًا كل رسالة خلال الـ 24 ساعة التالية، فيحمل `webhook-signature` توقيعين ويكون لدى خادمك يوم للانتقال. بعدها يوقّع الجديد وحده.

## كم مفتاحًا يمكنك امتلاكه {#how-many-you-can-have}

تسمح الخطة المجانية بـ 3 عناوين ويب هوك. وتسمح ZTools Pro وGrowth Pro وGrowth Pro Team بـ 20، وتسمح Growth Ultimate وGrowth Ultimate Team بـ 40. ولا تُحتسب الرسائل ضمن طلباتك في اليوم.
