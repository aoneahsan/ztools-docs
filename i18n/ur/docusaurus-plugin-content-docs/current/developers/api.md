---
id: api
title: "‏ZTools API"
description: "‏ZTools کا REST API — بنیادی پتا، Authorization ہیڈر، جواب کا لفافہ، خرابیاں، cursor والے صفحے، درخواستوں کی حدیں، اور ہر چیز curl کی مثال کے ساتھ۔"
sidebar_label: "‏API کا تعارف"
sidebar_position: 2
topics: [developers, api, rest, openapi]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# ‏ZTools API

**ZTools API آپ کے اپنے ZTools ڈیٹا پر چلنے والا JSON REST API ہے۔** ہر درخواست کے ساتھ [رسائی کی کلید](./access-keys.md) ہوتی ہے اور وہ ایک ہی بنیادی پتے پر جاتی ہے:

```text
https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1
```

مشین کے پڑھنے والی تفصیل [OpenAPI دستاویز](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.json) ہے ([Markdown](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.md) میں بھی)۔ اس کے لیے کلید نہیں چاہیے، اور یہ فیلڈز کی اسی فہرست سے بنتی ہے جو API دیتا ہے۔ نیچے کی مثالیں پہلے شیل کے دو متغیر سیٹ کرتی ہیں:

```bash
export ZTOOLS_API="https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1"
export ZTOOLS_KEY="zt_pat_…"   # from Account → Other apps
```

## درخواستوں کی تصدیق {#signing-requests}

کلید کو bearer ٹوکن کے طور پر بھیجیں:

```bash
curl "$ZTOOLS_API/presets" -H "Authorization: Bearer $ZTOOLS_KEY"
```

درخواست آپ کی طرف سے کام کرتی ہے۔ اسے بالکل وہی قطاریں نظر آتی ہیں جو آپ ZTools میں دیکھتے ہیں، اور صرف ان حصوں میں جن پر کلید کے لیے نشان ہے۔ API اس ایپ کا سائن اِن ٹوکن بھی مانتا ہے جو آپ نے منسلک کی ہو؛ معاون عموماً اس کے بجائے [MCP](./assistants.md) کے ذریعے ZTools تک پہنچتے ہیں۔

درخواست کا مواد JSON ہوتا ہے، `Content-Type: application/json` کے ساتھ، ⁦64 KB⁩ تک۔ جو فیلڈ فہرست میں نہ ہو وہ رد کی جاتی ہے، کبھی نظر انداز نہیں ہوتی۔

## جواب میں کیا آتا ہے {#what-comes-back}

ایک چیز `data` کے اندر آتی ہے:

```json
{ "data": { "id": "3d0c7f52-9b1e-4f0a-8c6d-51a2e7b04f19", "name": "Brand colors", "tool_ids": ["color-picker", "contrast-checker"] } }
```

فہرست ایک صفحے کی صورت میں آتی ہے، `meta` کے ساتھ:

```json
{ "data": [ { "id": "…" }, { "id": "…" } ], "meta": { "next_cursor": "eyJyIjoi…", "limit": 20 } }
```

نئی چیز بنانے پر جواب `201` آتا ہے، نئی چیز کے ساتھ۔ ہٹانے پر `204`، خالی مواد کے ساتھ، یا `202` جب یہ کسی معاون نے مانگا ہو (دیکھیں [ہٹانا](#removing))۔

## خرابیاں {#errors}

ہر خرابی کی ایک ہی شکل ہے۔ `message` ایسا جملہ ہے جو کسی کو دکھایا جا سکتا ہے؛ ہمیں لکھتے وقت `correlation_id` کا حوالہ دیں۔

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

| اسٹیٹس | `code` | کب |
|---|---|---|
| 400 | `invalid_request` | کوئی فیلڈ نہیں ہے، اس کی اجازت نہیں یا شکل غلط ہے (`details.issues` میں ہر ایک درج ہے)، مواد JSON نہیں، یا cursor کا وقت ختم ہو گیا |
| 401 | `invalid_token` | کلید نہیں ہے، یا غلط، ختم شدہ یا ہٹائی ہوئی ہے |
| 403 | `scope_required` | کلید پر اس کا نشان نہیں۔ `details.scope` بتاتا ہے کہ کون سا نشان چاہیے |
| 404 | `not_found` | آپ کے اکاؤنٹ پر اس id کی کوئی چیز نہیں، چاہے وہ کسی اور کی id ہو یا غلط شکل کی |
| 405 | `method_not_allowed` | پتا موجود ہے، مگر اس طریقے کے لیے نہیں، جیسے `/teams` پر `POST` |
| 409 | `conflict` | یہ پہلے سے موجود ہے، جیسے وہ ٹول جو پہلے ہی پسندیدہ ہے |
| 413 | `payload_too_large` | مواد ⁦64 KB⁩ سے بڑا ہے |
| 429 | `rate_limited` | بہت زیادہ درخواستیں۔ `Retry-After` سیکنڈ انتظار کریں |
| 500 | `internal` | ہماری طرف کچھ خراب ہو گیا |

## نتائج کے صفحے {#pages-of-results}

فہرست میں 20 چیزیں آتی ہیں، سوائے اس کے کہ آپ `limit` سے 1 اور 50 کے بیچ کوئی تعداد مانگیں۔ اور چیزیں ہوں تو `meta.next_cursor` میں cursor ہوتا ہے؛ اسے اسی کوئری کے ساتھ `cursor` کے طور پر واپس بھیجیں۔ جب یہ `null` ہو تو سب آ چکی ہیں۔

```bash
curl "$ZTOOLS_API/history?limit=50" -H "Authorization: Bearer $ZTOOLS_KEY"
curl "$ZTOOLS_API/history?limit=50&cursor=eyJyIjoi…" -H "Authorization: Bearer $ZTOOLS_KEY"
```

‏cursor کی مدت 15 منٹ ہے اور وہ صرف اسی کوئری کے لیے چلتا ہے جس سے بنا ہو۔ اس کے بعد اس کے بغیر دوبارہ شروع کریں۔

ہر فہرست کی ایک ہی مقررہ ترتیب ہے، جو نیچے اس چیز کے ساتھ لکھی ہے۔ چند فہرستوں میں فلٹر لگتا ہے، جو `field.eq=value` کی شکل میں لکھا جاتا ہے۔

## درخواستوں کی حدیں {#rate-limits}

- ہر کلید یا معاون کے لیے **ایک منٹ میں 120 درخواستیں**، تاکہ بے قابو لوپ جلدی رک جائے۔
- آپ کے لیے **روزانہ کی درخواستیں**، ہر کلید اور معاون کو ملا کر: مفت پلان پر 5,000، ‏ZTools Pro، ‏Growth Pro اور Growth Pro Team پر 50,000، ‏Growth Ultimate اور Growth Ultimate Team پر 100,000۔ دن آدھی رات UTC پر نئے سرے سے شروع ہوتا ہے۔

جوابوں میں `RateLimit-Limit`، ‏`RateLimit-Remaining` اور `RateLimit-Reset` ہوتے ہیں (دونوں حدوں میں سے جو زیادہ تنگ ہو، اس کے دوبارہ شروع ہونے تک کے سیکنڈ)۔ جواب `429` میں `Retry-After` بھی ہوتا ہے۔ رد کی گئی درخواستیں بھی گنی جاتی ہیں، اس لیے لگاتار کوشش کرتے رہنے سے درخواستیں رد ہی ہوتی رہتی ہیں۔

## ہٹانا {#removing}

جس کلید پر **ہٹانا** کا نشان ہو، اس کے ساتھ `DELETE` چیز کو فوراً ہٹا دیتا ہے اور جواب `204` آتا ہے۔

جب کوئی معاون کچھ ہٹانا چاہے تو فوراً کچھ نہیں ہٹتا۔ API کا جواب `202` ہوتا ہے:

```json
{
  "data": {
    "status": "pending_confirmation",
    "confirm_url": "https://ztools.zaions.com/developers/confirm/8a41c0d2-7e5b-4f3a-9c18-0b6d2e9f7a35",
    "expires_at": "2026-11-21T09:40:00.000Z"
  }
}
```

آپ لنک کھولتے ہیں، دیکھتے ہیں کہ اس میں کیا ہے اور اس کے ساتھ کیا جائے گا، اور **ہٹائیں** یا **رہنے دیں** چنتے ہیں۔ درخواست 10 منٹ بعد ختم ہو جاتی ہے اور کچھ نہیں ہٹایا جاتا۔ مزید [معاون](./assistants.md#removing-waits-for-your-yes) میں۔

## آپ کا ZTools ڈیٹا {#your-ztools-data}

ہر حصہ اپنے `:read` نشان سے پڑھا جاتا ہے، `:write` سے بنایا اور بدلا جاتا ہے، اور `:delete` سے ہٹایا جاتا ہے۔

### پسندیدہ {#favorites}

وہ ٹولز جو آپ نے دل کے نشان سے محفوظ کیے، آپ کی اپنی ترتیب میں (`sort_order`)۔ پسندیدہ کی id ٹول ہی کی id ہے، وہی جو اس کے ZTools پتے میں ہے۔

| | |
|---|---|
| پتے | `GET /favorites` · `POST /favorites` · `GET`, `PATCH`, `DELETE /favorites/{tool_id}` |
| فیلڈز | `id`, `tool_id`, `sort_order`, `added_at`, `updated_at` |
| آپ کیا بھیجتے ہیں | ‏`tool_id` (لازمی)، ‏`sort_order` |

```bash
curl -X POST "$ZTOOLS_API/favorites" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"tool_id": "json-formatter"}'

curl -X DELETE "$ZTOOLS_API/favorites/json-formatter" -H "Authorization: Bearer $ZTOOLS_KEY"
```

### محفوظ ترتیبیں {#presets}

ٹول کی وہ سیٹنگز جو آپ نے نام دے کر محفوظ کیں، تازہ ترین تبدیلی پہلے۔ `data` میں سیٹنگز ویسے ہی ہوتی ہیں جیسے ٹول انہیں رکھتا ہے؛ `usage_count` کی گنتی ZTools کرتا ہے۔ محفوظ ترتیب کا ٹول اس کے بنتے وقت طے ہوتا ہے اور بدلا نہیں جا سکتا۔

| | |
|---|---|
| پتے | `GET /presets` · `POST /presets` · `GET`, `PATCH`, `DELETE /presets/{id}` |
| فلٹر | `tool_id.eq` |
| فیلڈز | `id`, `tool_id`, `name`, `description`, `tags`, `data`, `usage_count`, `created_at`, `updated_at` |
| آپ کیا بھیجتے ہیں | ‏`tool_id`، ‏`name`، ‏`data` (بناتے وقت سب لازمی)، ‏`description`، ‏`tags` |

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

‏`data` کے اندر کی کلیدیں ہر ٹول کی اپنی ہیں اور ایک ٹول سے دوسرے میں مختلف ہوتی ہیں۔ کوئی محفوظ ترتیب لکھنے سے پہلے ZTools میں بنائی ہوئی اپنی کسی محفوظ ترتیب کو پڑھ کر اس کی شکل دیکھ لیں۔

### سابقہ ریکارڈ اور ٹیگ {#history-and-tags}

ٹول کے وہ استعمال جو آپ نے محفوظ کیے، نئے پہلے (`ran_at`)۔ استعمال کا `input`، ‏`output` اور `options` محفوظ ہوتے وقت طے ہو جاتے ہیں۔ اس کے بعد صرف `note`، ‏`tags`، ‏`is_pinned` اور `is_archived` بدلتے ہیں، جیسے ایپ میں۔ سابقہ ریکارڈ کے ٹیگ ایک الگ فہرست ہیں، نام کی ترتیب میں۔

| | |
|---|---|
| پتے | `GET /history` · `POST /history` · `GET`, `PATCH`, `DELETE /history/{id}` · `GET /history_tags` · `POST /history_tags` · `GET`, `PATCH`, `DELETE /history_tags/{id}` |
| سابقہ ریکارڈ کی فیلڈز | `id`, `tool_id`, `input`, `output`, `options`, `operation`, `processing_ms`, `note`, `tags`, `is_pinned`, `is_archived`, `ran_at`, `updated_at` |
| ٹیگ کی فیلڈز | `id`, `name`, `color`, `created_at`, `updated_at` |
| آپ کیا بھیجتے ہیں | سابقہ ریکارڈ: `tool_id` (لازمی)، پھر ان میں سے کوئی بھی: `input`، ‏`output`، ‏`options`، ‏`operation`، ‏`processing_ms`، ‏`note`، ‏`tags`، ‏`is_pinned`، ‏`is_archived` · ٹیگ: `name` (لازمی)، ‏`color` |

```bash
curl -X PATCH "$ZTOOLS_API/history/5c9e0a1b-2d3f-4a5b-8c7d-6e9f0a1b2c3d" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"note": "Invoice export for October", "is_pinned": true}'
```

### مجموعے {#collections}

ایک قسم کے کام کے لیے اکٹھے کیے ہوئے ٹولز، آپ کی اپنی ترتیب میں۔ `tool_ids` میں ٹولز کی id درج ہوتی ہیں۔

| | |
|---|---|
| پتے | `GET /collections` · `POST /collections` · `GET`, `PATCH`, `DELETE /collections/{id}` |
| فیلڈز | `id`, `name`, `description`, `icon`, `color`, `tool_ids`, `sort_order`, `created_at`, `updated_at` |
| آپ کیا بھیجتے ہیں | ‏`name` (لازمی)، ‏`description`، ‏`icon`، ‏`color`، ‏`tool_ids`، ‏`sort_order` |

```bash
curl -X POST "$ZTOOLS_API/collections" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Brand colors", "tool_ids": ["color-picker", "contrast-checker"]}'
```

مجموعہ ہٹانے سے صرف گروپ ہٹتا ہے۔ اس کے ٹولز رہتے ہیں۔

### ورک فلوز {#workflows}

ٹولز کی کڑیاں جو آپ نے بنائیں، تازہ ترین تبدیلی پہلے۔ `nodes` میں مراحل اور ان کی سیٹنگز ہوتی ہیں، `edges` میں یہ کہ ایک مرحلے کا نتیجہ اگلے کو کیسے ملتا ہے۔ `run_count` کی گنتی ZTools کرتا ہے۔ `is_public` آن کرنے سے لنک رکھنے والا کوئی بھی اسے کھول اور نقل کر سکتا ہے، جیسے ایپ میں شیئر کرنے سے ہوتا ہے۔ یہاں صرف آپ کے اپنے ورک فلوز ہیں۔

| | |
|---|---|
| پتے | `GET /workflows` · `POST /workflows` · `GET`, `PATCH`, `DELETE /workflows/{id}` |
| فیلڈز | `id`, `name`, `description`, `nodes`, `edges`, `is_public`, `author_name`, `run_count`, `created_at`, `updated_at` |
| آپ کیا بھیجتے ہیں | ‏`name`، ‏`nodes`، ‏`edges` (بناتے وقت سب لازمی)، ‏`description`، ‏`is_public`، ‏`author_name` |

```bash
curl -X PATCH "$ZTOOLS_API/workflows/0e4a8b2c-6d1f-4c3e-a5b7-9f8e7d6c5b4a" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Resize, compress, rename"}'
```

### قابلِ تبدیل QR کوڈ اور ان کے اسکین {#dynamic-qr-codes}

آپ کے قابلِ تبدیل QR کوڈ، نئے پہلے۔ کوڈ کی id اس مختصر لنک کا کوڈ ہے جو اس کی تصویر کھولتی ہے۔ `destination` وہ جگہ ہے جہاں اسکین لوگوں کو بھیجتا ہے، ایک `http` یا `https` پتا؛ `is_active` بند کرنے سے کوڈ رک جاتا ہے، اور اسکین پر اس کے بجائے ایک نوٹس نظر آتا ہے۔ `scan_count` اور `last_scan_at` کا حساب ZTools رکھتا ہے۔

اسکین صرف پڑھے جا سکتے ہیں، نئے پہلے، اور `code.eq` سے کوڈ کے حساب سے فلٹر ہوتے ہیں۔ ہر ایک میں وقت، اور اندازاً جگہ اور ڈیوائس کی قسم ہوتی ہے۔ ZTools کوئی IP پتا محفوظ نہیں کرتا۔

| | |
|---|---|
| پتے | `GET /qr_codes` · `POST /qr_codes` · `GET`, `PATCH`, `DELETE /qr_codes/{code}` · `GET /qr_scans` |
| کوڈ کی فیلڈز | `id`, `label`, `destination`, `is_active`, `scan_count`, `last_scan_at`, `created_at`, `updated_at` |
| اسکین کی فیلڈز | `id`, `code`, `scanned_at`, `country`, `region`, `city`, `device`, `os`, `browser`, `referer_host` |
| آپ کیا بھیجتے ہیں | ‏`destination` (لازمی)، ‏`label`، ‏`is_active` |

چھپے ہوئے کوڈ کی منزل بدلیں:

```bash
curl -X PATCH "$ZTOOLS_API/qr_codes/k7Qp2x" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"destination": "https://example.com/menu-winter"}'
```

اس کے تازہ ترین اسکین پڑھیں:

```bash
curl "$ZTOOLS_API/qr_scans?code.eq=k7Qp2x&limit=50" -H "Authorization: Bearer $ZTOOLS_KEY"
```

کوڈ ہٹانے سے اس کے اسکین بھی ہٹ جاتے ہیں، اور چھپی ہوئی نقل لوگوں کو آگے بھیجنا بند کر دیتی ہے۔

### زیرِ نگرانی سائٹس {#tracked-sites}

وہ سائٹس جہاں آپ اے آئی بوٹس کی آمد گنتے ہیں، نئی پہلے۔ `site_key` آپ کے visibility pixel کی کلید ہے، جو ZTools بناتا ہے۔ بوٹس کی روزانہ گنتی ایپ میں ہی رہتی ہے۔

| | |
|---|---|
| پتے | `GET /tracked_sites` · `POST /tracked_sites` · `GET`, `PATCH`, `DELETE /tracked_sites/{id}` |
| فیلڈز | `id`, `name`, `url`, `site_key`, `created_at` |
| آپ کیا بھیجتے ہیں | ‏`name`، ‏`url` (دونوں لازمی) |

```bash
curl -X POST "$ZTOOLS_API/tracked_sites" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Shop", "url": "https://shop.example.com"}'
```

### ترجیحات {#preferences}

ہر حصے کے لیے سیٹنگز کا ایک آبجیکٹ: `accessibility`، ‏`i18n`، ‏`appTheme`، ‏`pushNotifications` اور `notifications`۔ اس کی id حصے کا نام ہے۔ ترجیحات پڑھی اور بدلی جاتی ہیں، کبھی ہٹائی نہیں جاتیں۔

| | |
|---|---|
| پتے | `GET /preferences` · `POST /preferences` · `GET`, `PATCH /preferences/{area}` |
| فیلڈز | `id`, `key`, `value`, `updated_at` |
| آپ کیا بھیجتے ہیں | بناتے وقت `key` اور `value`؛ بدلتے وقت `value` |

```bash
curl "$ZTOOLS_API/preferences/appTheme" -H "Authorization: Bearer $ZTOOLS_KEY"
```

‏`value` میں اس حصے کی سیٹنگز ویسے ہی ہوتی ہیں جیسے ایپ انہیں رکھتی ہے۔ ایک سیٹنگ بدلنے کے لیے پورا حصہ پڑھیں، وہی ایک کلید بدلیں، اور پورا آبجیکٹ `value` کے طور پر واپس بھیج دیں۔

### اطلاعات {#notifications}

آپ کا ZTools اِن باکس، نئی اطلاعات پہلے۔ آپ اسے پڑھ سکتے ہیں، کسی اطلاع کو پڑھا ہوا یا نہ پڑھا ہوا بنا سکتے ہیں، اور اسے صاف کر سکتے ہیں۔ اطلاعات ZTools لکھتا ہے؛ API کوئی اطلاع نہیں بنا سکتا۔

| | |
|---|---|
| پتے | `GET /notifications` · `GET`, `PATCH`, `DELETE /notifications/{id}` |
| فیلڈز | `id`, `type`, `title`, `body`, `priority`, `severity`, `action_url`, `action_text`, `source`, `expires_at`, `read_at`, `created_at` |
| آپ کیا بھیجتے ہیں | ‏`read_at`: وقت لکھنے سے پڑھی ہوئی، `null` سے نہ پڑھی ہوئی بن جاتی ہے |

```bash
curl -X PATCH "$ZTOOLS_API/notifications/9a8b7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"read_at": "2026-11-21T09:30:00Z"}'
```

## شیئر کی ہوئی، صرف پڑھنا {#shared-read-only}

ان میں دوسرے لوگ بھی شامل ہیں، اس لیے ZTools سے باہر یہ صرف پڑھی جا سکتی ہیں، کلید کچھ بھی کہے: `POST`، ‏`PATCH` یا `DELETE` پر جواب `405` آتا ہے۔ ان سب کے لیے **ٹیم اور شیئر کی ہوئی چیزیں پڑھنا** کا نشان (`shared:read`) چاہیے، اور ہر ایک صفحے کے لیے `GET /<name>` اور ایک چیز کے لیے `GET /<name>/{id}` ہے۔

| پتا | اس میں کیا ہے | ترتیب |
|---|---|---|
| `/teams` | وہ ٹیمیں جو آپ کی ہیں یا جن میں آپ شامل ہیں: `name`، ‏`seats`، ‏`is_owner` | نام |
| `/team_members` | ہر ٹیم میں کون ہے، `display_name` اور `role` کے ساتھ، اور `is_you`۔ ای میل یا تصاویر نہیں۔ `team_id.eq` سے فلٹر کریں | شمولیت |
| `/workspaces` | آپ کے ڈیش بورڈ کے ورک اسپیس `name` کے ساتھ، اور یہ کہ ان میں سے شروع والا کون سا ہے۔ ان کا لے آؤٹ نہیں | تازہ ترین تبدیلی |
| `/shared_links` | ٹول کے وہ نتیجے جو آپ نے شیئر کیے: لنک کی id، ٹول، عنوان، کون دیکھ سکتا ہے، کتنی بار کھلا، اور کب ختم ہو گا۔ اس سے کیا کھلتا ہے، یہ نہیں | نئے پہلے |
| `/shared_documents` | قانونی دستاویزات جو آپ نے لنک سے شیئر کیں، کھلنے اور برآمد ہونے کی گنتی کے ساتھ۔ دستاویز کا متن نہیں | نئے پہلے |
| `/comments` | شیئر کیے ہوئے ٹول کے مواد پر آپ کے لکھے ہوئے تبصرے | نئے پہلے |
| `/reviews` | ‏ZTools کے ٹولز پر آپ کے لکھے ہوئے جائزے، ان کی ریٹنگ اور کتنوں کے کام آئے، اس کی گنتی کے ساتھ | نئے پہلے |
| `/review_votes` | وہ جائزے جنہیں آپ نے `helpful` یا `not-helpful` کہا | نئے پہلے |
| `/product_votes` | وہ پروڈکٹس جنہیں آپ نے `up` یا `down` ووٹ دیا | نئے پہلے |
| `/blog_posts` | ‏ZTools بلاگ کی شائع شدہ پوسٹس: عنوان، اقتباس، ٹیگ اور `url`۔ خود مضمون `url` پر ہے | نئے پہلے |

```bash
curl "$ZTOOLS_API/team_members?team_id.eq=2b6f9d3e-1a4c-4e7b-8f0a-3c5d7e9f1b2a" \
  -H "Authorization: Bearer $ZTOOLS_KEY"
```

## آپ کا پلان اور استعمال {#your-plan-and-use}

یہ ہر کلید اور معاون بغیر نشان کے پڑھتا ہے (`account:read`)۔

| پتا | اس میں کیا ہے |
|---|---|
| `GET /account` | ایک ہی چیز: آپ کا `plan` جیسا ZTools اسے طے کرتا ہے، `ztools_pro`، کوئی آزمائشی پلان اور اس کے ختم ہونے کا وقت، آپ کے پلان کی `limits` (`null` کا مطلب کوئی حد نہیں)، اور `other_apps`: کلیدوں، روزانہ کی درخواستوں، ویب ہُک کے پتوں اور معاونین کی چار حدیں، آج کی درخواستوں کے ساتھ |
| `GET /usage` | ‏Growth Suite کا استعمال، مہینے اور حد کے حساب سے، آپ کا یا آپ کی ٹیم کا، نیا مہینہ پہلے |
| `GET /token` | اس درخواست کی کلید کیا ہے اور اس کے پاس کون سے scopes ہیں ([مثال](./access-keys.md#checking-what-a-key-can-do)) |

```bash
curl "$ZTOOLS_API/account" -H "Authorization: Bearer $ZTOOLS_KEY"
```

ادائیگیاں، چیک آؤٹ اور بلنگ کی id یہاں کبھی نہیں ہوتیں۔

## ‏API کیا کبھی نہیں دیتا {#what-the-api-never-serves}

‏Speak کی ریکارڈنگز اور آواز کے نوٹس، اے آئی معاون کی گفتگو، Growth Suite کے فراہم کنندہ کی کلیدیں، ادائیگیاں، آپ کا ای میل اور Google سائن اِن، دو مرحلوں والا سائن اِن، خود کلیدیں، خفیہ کوڈ اور کنکشن، ایڈمن، اور دوسرے لوگوں کی نجی قطاریں۔ کلید پر نشان کچھ بھی ہو، کوئی پتا ان تک نہیں پہنچتا۔
