---
id: webhooks
title: "ZTools वेबहुक"
description: "ZTools वेबहुक की हर घटना और उसका डेटा, Node और Python में Standard Webhooks का सिग्नेचर कैसे जाँचें, और दोबारा कोशिश, रोकना और बंद होना कैसे काम करता है।"
sidebar_label: "वेबहुक"
sidebar_position: 4
topics: [developers, webhooks, standard-webhooks]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# वेबहुक

**कुछ बदलते ही, जैसे आपके किसी QR कोड के स्कैन होने पर, ZTools आपके सर्वर को साइन किया हुआ संदेश भेजता है।** हर संदेश [Standard Webhooks](https://www.standardwebhooks.com/) से साइन होता है, ताकि आपका सर्वर साबित कर सके कि वह ZTools से आया और रास्ते में बदला नहीं गया। पते **खाता**, फिर [**दूसरे ऐप**](https://ztools.zaions.com/account/other-apps) में, **वेबहुक** के नीचे जोड़े जाते हैं।

घटना हर बदलाव पर भेजी जाती है, चाहे वह ऐप में हुआ हो, Android पर, एक्सेस कुंजी से या किसी सहायक से।

## पता जोड़ना {#adding-an-address}

1. **वेबहुक जोड़ें** चुनें।
2. **इस पते पर भेजें** के नीचे पता पेस्ट करें।
3. **ये घटनाएँ भेजें** के नीचे उन घटनाओं पर निशान लगाएँ जिन्हें भेजना है।
4. **लिखी हुई सामग्री भी शामिल करें** को बंद रहने दें, जब तक आपके सर्वर को वह सामग्री न चाहिए ([नीचे](#what-a-delivery-carries) देखें)।
5. **वेबहुक जोड़ें** चुनें, फिर साइनिंग सीक्रेट कॉपी करें। वह `whsec_` से शुरू होता है।

पता ऐसा होना चाहिए, जहाँ इंटरनेट से पहुँचा जा सके:

- सिर्फ़ `https`, पोर्ट 443 या 8443 पर।
- पते में नाम या पासवर्ड नहीं। उसकी जगह सिग्नेचर जाँचें।
- निजी नेटवर्क, लोकल होस्ट या ZTools का पता नहीं। पता जोड़ते समय जाँचा जाता है और हर संदेश पर दोबारा, और रीडायरेक्ट के पीछे नहीं जाया जाता।

पता जुड़ने पर हम आपको ईमेल करते हैं।

## घटनाएँ {#events}

| घटना | कब |
|---|---|
| `favorite.added` | दिल दबाकर टूल सहेजा गया |
| `favorite.removed` | टूल पसंदीदा से हटा |
| `preset.created` | प्रीसेट सहेजा गया |
| `preset.updated` | प्रीसेट का नाम या सेटिंग बदली गई |
| `preset.deleted` | प्रीसेट हटाया गया |
| `history.saved` | टूल का एक रन इतिहास में सहेजा गया |
| `history.deleted` | इतिहास से एक रन हटाया गया |
| `collection.created` | संग्रह बनाया गया |
| `collection.updated` | टूल जोड़े या हटाए गए, या नाम बदला गया |
| `collection.deleted` | संग्रह हटाया गया |
| `workflow.created` | वर्कफ़्लो बनाया गया |
| `workflow.updated` | वर्कफ़्लो के चरण बदले गए |
| `workflow.deleted` | वर्कफ़्लो हटाया गया |
| `qr_code.created` | कोड बनाया गया |
| `qr_code.updated` | कोड की मंज़िल बदली गई या उसे रोका गया |
| `qr_code.scanned` | आपका कोई कोड स्कैन हुआ |
| `qr_code.deleted` | कोड हटाया गया |
| `tracked_site.added` | AI बॉट की गिनती के लिए साइट जोड़ी गई |
| `tracked_site.removed` | साइट हटाई गई |
| `notification.created` | आपके इनबॉक्स में सूचना आई |
| `webhook.test` | आपने **टेस्ट घटना भेजें** चुना |

`.updated` वाली घटना तभी भेजी जाती है, जब आपका लिखा कुछ बदले। ZTools की अपनी गिनतियों से, जैसे कोई प्रीसेट कितनी बार इस्तेमाल हुआ, वर्कफ़्लो कितनी बार चला या कोड के स्कैन, कोई घटना नहीं जाती।

## संदेश में क्या होता है {#what-a-delivery-carries}

हर संदेश JSON body वाला एक `POST` है: घटना का `type`, `timestamp` यानी वह कब हुई, और `data`। इस उदाहरण का सिग्नेचर बनावटी है; असली सिग्नेचर आपके सीक्रेट से जाँचने पर सही निकलता है।

**"लिखी हुई सामग्री भी शामिल करें" बंद हो**, तो `data` में सिर्फ़ आइटम की `id`, उसका `name` और `occurred_at` होते हैं। आपका लिखा कुछ भी ZTools से बाहर नहीं जाता:

```http
POST /hooks/ztools HTTP/1.1
Content-Type: application/json
User-Agent: ZTools-Webhooks/1.0
webhook-id: msg_4f1d2c3b5a6e4d7c8b9a0f1e2d3c4b5a
webhook-timestamp: 1795253405
webhook-signature: v1,K5oZfzN95Z9UVu1EsfQmfVNQhnkZ2pj9o9NDN/H/pI4=

{"type":"qr_code.scanned","timestamp":"2026-11-21T09:30:05.214Z","data":{"id":"scan_5521","name":"k7Qp2x","occurred_at":"2026-11-21T09:30:05.214Z"}}
```

हर तरह के आइटम के लिए `id` और `name` क्या हैं:

| घटनाएँ | `data.id` | `data.name` |
|---|---|---|
| `favorite.*` | टूल की id | टूल की id |
| `preset.*`, `collection.*`, `workflow.*`, `tracked_site.*` | आइटम की id | उसका नाम |
| `history.*` | रन की id | टूल की id |
| `qr_code.created`, `.updated`, `.deleted` | कोड | उसका लेबल |
| `qr_code.scanned` | स्कैन, `scan_<n>` के रूप में | वह कोड जो स्कैन हुआ |
| `notification.created` | सूचना की id | उसका शीर्षक |
| `webhook.test` | कोई नहीं: `data` में `{"message": "Test event"}` होता है | |

**"लिखी हुई सामग्री भी शामिल करें" चालू हो**, तो `data` में आइटम के फ़ील्ड भी होते हैं, वही जो [API](./api.md#your-ztools-data) लौटाता है: रन का इनपुट और आउटपुट, नोट, प्रीसेट की सेटिंग, QR कोड कहाँ ले जाता है, और बाकी सब। हटाने वाले संदेश में आइटम वैसा होता है जैसा वह हटने से ठीक पहले था।

इसे चालू करने के लिए नया साइन-इन चाहिए, और [दो चरणों वाला साइन-इन](./two-step-sign-in.md) चालू हो तो ऑथेंटिकेटर ऐप का कोड भी, क्योंकि उसके बाद आपका लिखा उस पते पर जाने लगता है। हर पते की अपनी अलग पसंद रहती है; पंक्ति में **लिखी हुई सामग्री शामिल है।** या **सिर्फ़ id और नाम।** लिखा होता है।

एक ही घटना किसी पते पर एक से ज़्यादा बार पहुँच सकती है, जैसे समय पर जवाब न मिलने के बाद। एक घटना की हर दोबारा कोशिश में `webhook-id` वही रहता है, इसलिए उसे सहेजें और जिसे सँभाल चुके हैं उसे छोड़ दें।

## जाँचना कि संदेश ZTools से ही आया है {#checking-a-delivery}

सिग्नेचर `v1,` और `<webhook-id>.<webhook-timestamp>.<body>` का base64 HMAC-SHA256 है, जिसकी कुंजी आपका सीक्रेट है: `whsec_` के बाद का हिस्सा, base64 से डिकोड किया हुआ। जब दो सीक्रेट साइन करते हैं, तब `webhook-signature` में एक से ज़्यादा सिग्नेचर हो सकते हैं, स्पेस से अलग किए हुए ([सीक्रेट बदलना](#replacing-the-secret) देखें); कोई एक भी मेल खाए, तो संदेश मान लें।

जाँच के तीन नियम:

- **मूल body** इस्तेमाल करें, एक-एक बाइट वैसी ही। पार्स करके दोबारा लिखा JSON मेल नहीं खाएगा।
- जो `webhook-timestamp` आपकी घड़ी से 5 मिनट से ज़्यादा दूर हो, उसे नामंज़ूर करें, ताकि पुराना संदेश दोबारा न चलाया जा सके।
- तुलना constant time में करें।

कोई भी [Standard Webhooks लाइब्रेरी](https://github.com/standard-webhooks/standard-webhooks) ये तीनों काम करती है। उसके बिना:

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

दोनों नमूने उसी साइन करने वाले कोड से जाँचे गए हैं जिसे ZTools इस्तेमाल करता है, एक सीक्रेट के साथ भी और दो के साथ भी।

## जवाब देना, दोबारा कोशिश और बंद होना {#answering-retries-and-turning-off}

10 सेकंड के भीतर कोई भी `2xx` जवाब दें, धीमा काम उसके बाद करें। कुछ और जवाब मिले, या समय पर जवाब न मिले, तो वह कोशिश नाकाम मानी जाती है।

ZTools 5 सेकंड, 5 मिनट, 30 मिनट, 2 घंटे, 5 घंटे, 10 घंटे और फिर 10 घंटे बाद दोबारा कोशिश करता है: लगभग 27 घंटों में आठ कोशिशें, हमेशा उसी `webhook-id` के साथ। आख़िरी के बाद संदेश रुक जाता है, और उसे सूची से दोबारा भेजा जा सकता है।

- `410 Gone` जवाब मिलते ही पता बंद हो जाता है।
- जो पता 5 दिन तक लगातार नाकाम रहे, वह बंद कर दिया जाता है।

दोनों हालत में हम आपको आख़िरी त्रुटि ईमेल करते हैं, और पंक्ति में **बार-बार न पहुँचने पर बंद** लिखा होता है। उस समय की घटनाएँ नहीं भेजी जातीं। अपना सर्वर ठीक करें, फिर **फिर चालू करें** चुनें।

## पता सँभालना {#managing-an-address}

- **टेस्ट घटना भेजें** उसी समय पते पर `webhook.test` भेजता है।
- **हमने क्या भेजा** भेजे गए संदेशों की सूची है: कब, कौन-सी घटना, आपके सर्वर ने क्या जवाब दिया, कितना समय लगा और कौन-सी कोशिश थी। नाकाम संदेश में लिखा होता है कि अगली कोशिश कब होगी; **फिर भेजें** एक बार और भेजता है।
- **रोकें** भेजना रोक देता है, जब तक आप **फिर शुरू करें** न चुनें।
- **हटाएँ** चुनें, फिर दोबारा दबाएँ, और उसके बाद कुछ नहीं भेजा जाता।

### सीक्रेट देखना और बदलना {#replacing-the-secret}

**सीक्रेट दिखाएँ** साइन इन करने के 10 मिनट के भीतर काम करता है, [एक्सेस कुंजी](./access-keys.md#showing-a-key-again) की तरह।

**नया सीक्रेट बनाएँ** चुनें, फिर दोबारा दबाएँ, तो नया बनता है। अगले 24 घंटे दोनों सीक्रेट हर संदेश साइन करते हैं, इसलिए `webhook-signature` में दो सिग्नेचर होते हैं और आपके सर्वर को बदलने के लिए एक दिन मिलता है। उसके बाद सिर्फ़ नया साइन करता है।

## कितनी कुंजियाँ मिलती हैं {#how-many-you-can-have}

मुफ़्त प्लान पर 3 वेबहुक पते मिलते हैं। ZTools Pro, Growth Pro और Growth Pro Team पर 20; Growth Ultimate और Growth Ultimate Team पर 40। ये संदेश आपके रोज़ के अनुरोधों में नहीं गिने जाते।
