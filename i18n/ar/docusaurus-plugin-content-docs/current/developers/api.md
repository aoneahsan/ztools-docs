---
id: api
title: "واجهة ZTools API"
description: "واجهة ZTools REST API: العنوان الأساسي، وترويسة Authorization، ومغلّف الرد، والأخطاء، والتنقل بين الصفحات بالمؤشر، وحدود المعدل، وكل مورد مع مثال curl."
sidebar_label: "واجهة API"
sidebar_position: 2
topics: [developers, api, rest, openapi]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# واجهة ZTools API

**واجهة ZTools API هي واجهة REST بصيغة JSON لبياناتك في ZTools.** يحمل كل طلب [مفتاح وصول](./access-keys.md) ويذهب إلى عنوان أساسي واحد:

```text
https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1
```

الوصف الذي تقرؤه البرامج هو [مستند OpenAPI](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.json) (ومتاح أيضًا بصيغة [Markdown](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.md)). لا يحتاج إلى مفتاح، ويُبنى من قائمة الحقول نفسها التي تقدمها API. وتضبط الأمثلة أدناه متغيرين في الطرفية أولًا:

```bash
export ZTOOLS_API="https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1"
export ZTOOLS_KEY="zt_pat_…"   # from Account → Other apps
```

## توقيع الطلبات {#signing-requests}

أرسل المفتاح كرمز bearer:

```bash
curl "$ZTOOLS_API/presets" -H "Authorization: Bearer $ZTOOLS_KEY"
```

يتصرف الطلب باسمك. يرى الصفوف التي تراها أنت في ZTools بالضبط، وفي الأجزاء المحددة للمفتاح فقط. وتقبل API أيضًا رمز تسجيل الدخول لتطبيق ربطته، أما المساعدون فيصلون إلى ZTools عادة عبر [MCP](./assistants.md).

محتوى الطلب بصيغة JSON مع `Content-Type: application/json`، وحجمه حتى 64 KB. والحقل الذي لا يسرده المورد يُرفض، ولا يُتجاهل أبدًا.

## ما يعود إليك {#what-comes-back}

يعود العنصر الواحد داخل `data`:

```json
{ "data": { "id": "3d0c7f52-9b1e-4f0a-8c6d-51a2e7b04f19", "name": "Brand colors", "tool_ids": ["color-picker", "contrast-checker"] } }
```

تعود القائمة كصفحة، مع `meta`:

```json
{ "data": [ { "id": "…" }, { "id": "…" } ], "meta": { "next_cursor": "eyJyIjoi…", "limit": 20 } }
```

يُجاب الإنشاء بـ `201` مع العنصر الجديد. وتُجاب الإزالة بـ `204` دون محتوى، أو بـ `202` عندما يطلبها مساعد (راجع [الإزالة](#removing)).

## الأخطاء {#errors}

لكل الأخطاء الشكل نفسه. `message` جملة يمكنك عرضها على شخص، واذكر `correlation_id` عندما تراسلنا.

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

| الحالة | `code` | متى |
|---|---|---|
| 400 | `invalid_request` | حقل ناقص أو غير مسموح به أو بشكل خاطئ (يسرد `details.issues` كلًا منها)، أو المحتوى ليس JSON، أو انتهت صلاحية المؤشر |
| 401 | `invalid_token` | لا مفتاح، أو المفتاح خاطئ أو منتهي الصلاحية أو أُزيل |
| 403 | `scope_required` | المفتاح غير محدد لهذا. يذكر `details.scope` الخانة التي يحتاج إليها |
| 404 | `not_found` | لا شيء بهذا المعرّف في حسابك، ويشمل ذلك معرّف شخص آخر ومعرّفًا غير سليم |
| 405 | `method_not_allowed` | العنوان موجود، لكن ليس لهذه الطريقة، مثل `POST` إلى `/teams` |
| 409 | `conflict` | العنصر موجود بالفعل، مثل أداة هي في المفضلة أصلًا |
| 413 | `payload_too_large` | المحتوى أكبر من 64 KB |
| 429 | `rate_limited` | طلبات كثيرة جدًا. انتظر عدد الثواني المذكور في `Retry-After` |
| 500 | `internal` | حدث خطأ من جانبنا |

## صفحات النتائج {#pages-of-results}

تعيد القوائم 20 عنصرًا ما لم تطلب عددًا بين 1 و50 عبر `limit`. وعندما توجد عناصر أخرى، يحمل `meta.next_cursor` مؤشرًا، فأعد إرساله في `cursor` مع الاستعلام نفسه. وعندما تكون قيمته `null`، فلديك كل العناصر.

```bash
curl "$ZTOOLS_API/history?limit=50" -H "Authorization: Bearer $ZTOOLS_KEY"
curl "$ZTOOLS_API/history?limit=50&cursor=eyJyIjoi…" -H "Authorization: Bearer $ZTOOLS_KEY"
```

يبقى المؤشر صالحًا 15 دقيقة ولا يعمل إلا للاستعلام الذي أنشأه. بعد ذلك، ابدأ من جديد دونه.

لكل قائمة ترتيب ثابت واحد، مذكور تحت موردها أدناه. وتقبل بعض القوائم مرشّحًا يُكتب `field.eq=value`.

## حدود المعدل {#rate-limits}

- **120 طلبًا في الدقيقة** لكل مفتاح أو مساعد، فتتوقف الحلقة الخارجة عن السيطرة مبكرًا.
- **الطلبات في اليوم** لك، عبر كل المفاتيح والمساعدين معًا: 5,000 في المجانية، و50,000 في ZTools Pro وGrowth Pro وGrowth Pro Team، و100,000 في Growth Ultimate وGrowth Ultimate Team. ويبدأ اليوم من جديد عند منتصف الليل بتوقيت UTC.

تحمل الردود `RateLimit-Limit` و`RateLimit-Remaining` و`RateLimit-Reset` (عدد الثواني حتى يبدأ الحد الأضيق من الحدين من جديد). ويضيف الرد `429` الترويسة `Retry-After`. وتُحتسب الطلبات المرفوضة أيضًا، فإعادة المحاولة في حلقة متلاحقة تبقيك مرفوضًا.

## الإزالة {#removing}

بمفتاح حُددت له خانة **إزالة**، يزيل `DELETE` العنصر فورًا ويجيب بـ `204`.

عندما يطلب مساعد إزالة شيء، لا يُزال شيء مباشرة. تجيب API بـ `202`:

```json
{
  "data": {
    "status": "pending_confirmation",
    "confirm_url": "https://ztools.zaions.com/developers/confirm/8a41c0d2-7e5b-4f3a-9c18-0b6d2e9f7a35",
    "expires_at": "2026-11-21T09:40:00.000Z"
  }
}
```

تفتح الرابط، وترى ما يحتويه العنصر وما يُزال معه، ثم تختار **إزالة** أو **الإبقاء عليه**. تنتهي صلاحية الطلب بعد 10 دقائق ولا يُزال شيء. والمزيد في [المساعدون](./assistants.md#removing-waits-for-your-yes).

## بياناتك في ZTools {#your-ztools-data}

يُقرأ كل جزء بخانته `:read`، ويُنشأ ويُعدَّل بـ `:write`، ويُزال بـ `:delete`.

### المفضلة {#favorites}

الأدوات التي حفظتها بعلامة القلب، بالترتيب الذي تريده (`sort_order`). ومعرّف الأداة المفضلة هو معرّف الأداة نفسه الذي في عنوانها على ZTools.

| | |
|---|---|
| العناوين | `GET /favorites` · `POST /favorites` · `GET`, `PATCH`, `DELETE /favorites/{tool_id}` |
| الحقول | `id`, `tool_id`, `sort_order`, `added_at`, `updated_at` |
| ما ترسله | ‏`tool_id` (مطلوب)،‏ `sort_order` |

```bash
curl -X POST "$ZTOOLS_API/favorites" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"tool_id": "json-formatter"}'

curl -X DELETE "$ZTOOLS_API/favorites/json-formatter" -H "Authorization: Bearer $ZTOOLS_KEY"
```

### الإعدادات المحفوظة {#presets}

إعدادات أدوات حفظتها وسمّيتها، الأحدث تغييرًا أولًا. يحمل `data` الإعدادات كما تخزّنها الأداة، ويعدّ ZTools قيمة `usage_count`. وتُحدَّد أداة الإعداد المحفوظ عند إنشائه ولا يمكن تغييرها.

| | |
|---|---|
| العناوين | `GET /presets` · `POST /presets` · `GET`, `PATCH`, `DELETE /presets/{id}` |
| المرشّح | `tool_id.eq` |
| الحقول | `id`, `tool_id`, `name`, `description`, `tags`, `data`, `usage_count`, `created_at`, `updated_at` |
| ما ترسله | ‏`tool_id`،‏ `name`،‏ `data` (كلها مطلوبة عند الإنشاء)،‏ `description`،‏ `tags` |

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

المفاتيح داخل `data` تخص كل أداة وتختلف من أداة إلى أخرى. اقرأ إعدادًا محفوظًا أنشأته في ZTools لترى الشكل قبل أن تكتب واحدًا.

### السجل والوسوم {#history-and-tags}

عمليات تشغيل الأدوات التي حفظتها، الأحدث أولًا (`ran_at`). تُحدَّد قيم `input` و`output` و`options` عند حفظ التشغيل. وبعد ذلك لا يتغير إلا `note` و`tags` و`is_pinned` و`is_archived`، كما في التطبيق. ولوسوم سجلك قائمة مستقلة مرتبة بالاسم.

| | |
|---|---|
| العناوين | `GET /history` · `POST /history` · `GET`, `PATCH`, `DELETE /history/{id}` · `GET /history_tags` · `POST /history_tags` · `GET`, `PATCH`, `DELETE /history_tags/{id}` |
| حقول السجل | `id`, `tool_id`, `input`, `output`, `options`, `operation`, `processing_ms`, `note`, `tags`, `is_pinned`, `is_archived`, `ran_at`, `updated_at` |
| حقول الوسم | `id`, `name`, `color`, `created_at`, `updated_at` |
| ما ترسله | السجل: `tool_id` (مطلوب)، ثم أي من `input`،‏ `output`،‏ `options`،‏ `operation`،‏ `processing_ms`،‏ `note`،‏ `tags`،‏ `is_pinned`،‏ `is_archived` · الوسوم: `name` (مطلوب)،‏ `color` |

```bash
curl -X PATCH "$ZTOOLS_API/history/5c9e0a1b-2d3f-4a5b-8c7d-6e9f0a1b2c3d" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"note": "Invoice export for October", "is_pinned": true}'
```

### المجموعات {#collections}

أدوات جمعتها لنوع واحد من المهام، بالترتيب الذي تريده. يسرد `tool_ids` الأدوات بمعرّفاتها.

| | |
|---|---|
| العناوين | `GET /collections` · `POST /collections` · `GET`, `PATCH`, `DELETE /collections/{id}` |
| الحقول | `id`, `name`, `description`, `icon`, `color`, `tool_ids`, `sort_order`, `created_at`, `updated_at` |
| ما ترسله | ‏`name` (مطلوب)،‏ `description`،‏ `icon`،‏ `color`،‏ `tool_ids`،‏ `sort_order` |

```bash
curl -X POST "$ZTOOLS_API/collections" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Brand colors", "tool_ids": ["color-picker", "contrast-checker"]}'
```

إزالة مجموعة تزيل التجميع فقط. وتبقى الأدوات التي فيها.

### مسارات العمل {#workflows}

سلاسل أدوات بنيتها، الأحدث تغييرًا أولًا. يحمل `nodes` الخطوات وإعداداتها، ويحدد `edges` كيف يغذي ناتج خطوة الخطوة التالية. ويعدّ ZTools قيمة `run_count`. وضبط `is_public` يتيح لأي شخص لديه الرابط فتح سير العمل ونسخه، كما تفعل المشاركة في التطبيق. ولا تجد هنا إلا مسارات عملك.

| | |
|---|---|
| العناوين | `GET /workflows` · `POST /workflows` · `GET`, `PATCH`, `DELETE /workflows/{id}` |
| الحقول | `id`, `name`, `description`, `nodes`, `edges`, `is_public`, `author_name`, `run_count`, `created_at`, `updated_at` |
| ما ترسله | ‏`name`،‏ `nodes`،‏ `edges` (كلها مطلوبة عند الإنشاء)،‏ `description`،‏ `is_public`،‏ `author_name` |

```bash
curl -X PATCH "$ZTOOLS_API/workflows/0e4a8b2c-6d1f-4c3e-a5b7-9f8e7d6c5b4a" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Resize, compress, rename"}'
```

### رموز QR الديناميكية وعمليات مسحها {#dynamic-qr-codes}

رموز QR الديناميكية الخاصة بك، الأحدث أولًا. معرّف الرمز هو الكود الموجود في الرابط القصير الذي تفتحه صورته. و`destination` هو المكان الذي يرسل المسح الناس إليه، وهو عنوان `http` أو `https`، وإيقاف `is_active` يوقف الرمز مؤقتًا، فيعرض المسح إشعارًا بدلًا من ذلك. ويحتفظ ZTools بقيمتي `scan_count` و`last_scan_at`.

عمليات المسح للقراءة فقط، الأحدث أولًا، وتُرشَّح حسب الرمز عبر `code.eq`. تذكر كل منها الوقت، والمكان والجهاز على وجه التقريب. ولا يخزّن ZTools أي عنوان IP.

| | |
|---|---|
| العناوين | `GET /qr_codes` · `POST /qr_codes` · `GET`, `PATCH`, `DELETE /qr_codes/{code}` · `GET /qr_scans` |
| حقول الرمز | `id`, `label`, `destination`, `is_active`, `scan_count`, `last_scan_at`, `created_at`, `updated_at` |
| حقول المسح | `id`, `code`, `scanned_at`, `country`, `region`, `city`, `device`, `os`, `browser`, `referer_host` |
| ما ترسله | ‏`destination` (مطلوب)،‏ `label`،‏ `is_active` |

غيّر وجهة رمز مطبوع:

```bash
curl -X PATCH "$ZTOOLS_API/qr_codes/k7Qp2x" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"destination": "https://example.com/menu-winter"}'
```

اقرأ أحدث عمليات مسحه:

```bash
curl "$ZTOOLS_API/qr_scans?code.eq=k7Qp2x&limit=50" -H "Authorization: Bearer $ZTOOLS_KEY"
```

إزالة رمز تزيل عمليات مسحه أيضًا، وتتوقف النسخة المطبوعة عن توجيه الناس.

### المواقع المتابَعة {#tracked-sites}

المواقع التي تعدّ فيها زيارات روبوتات الذكاء الاصطناعي، الأحدث أولًا. `site_key` هو المفتاح الموجود في بكسل الظهور لديك، وينشئه ZTools. وتبقى أعداد الروبوتات اليومية في التطبيق.

| | |
|---|---|
| العناوين | `GET /tracked_sites` · `POST /tracked_sites` · `GET`, `PATCH`, `DELETE /tracked_sites/{id}` |
| الحقول | `id`, `name`, `url`, `site_key`, `created_at` |
| ما ترسله | ‏`name`،‏ `url` (كلاهما مطلوب) |

```bash
curl -X POST "$ZTOOLS_API/tracked_sites" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Shop", "url": "https://shop.example.com"}'
```

### التفضيلات {#preferences}

كائن إعدادات واحد لكل مجال: `accessibility` و`i18n` و`appTheme` و`pushNotifications` و`notifications`. والمعرّف هو اسم المجال. تُقرأ التفضيلات وتُعدَّل، ولا تُزال أبدًا.

| | |
|---|---|
| العناوين | `GET /preferences` · `POST /preferences` · `GET`, `PATCH /preferences/{area}` |
| الحقول | `id`, `key`, `value`, `updated_at` |
| ما ترسله | ‏`key` و`value` عند الإنشاء، و`value` عند التعديل |

```bash
curl "$ZTOOLS_API/preferences/appTheme" -H "Authorization: Bearer $ZTOOLS_KEY"
```

‏`value` هي إعدادات المجال كما يحتفظ بها التطبيق. لتغيير إعداد واحد، اقرأ المجال، وغيّر ذلك المفتاح وحده، وأعد إرسال الكائن كاملًا في `value`.

### الإشعارات {#notifications}

صندوق إشعاراتك في ZTools، الأحدث أولًا. يمكنك قراءته، وتحديد عنصر كمقروء أو غير مقروء، ومسحه. ويكتب ZTools الإشعارات، ولا يمكن لـ API إنشاء واحد.

| | |
|---|---|
| العناوين | `GET /notifications` · `GET`, `PATCH`, `DELETE /notifications/{id}` |
| الحقول | `id`, `type`, `title`, `body`, `priority`, `severity`, `action_url`, `action_text`, `source`, `expires_at`, `read_at`, `created_at` |
| ما ترسله | ‏`read_at`: وضع وقت فيه يجعل الإشعار مقروءًا، و`null` يجعله غير مقروء |

```bash
curl -X PATCH "$ZTOOLS_API/notifications/9a8b7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"read_at": "2026-11-21T09:30:00Z"}'
```

## مشترك، للقراءة فقط {#shared-read-only}

تشمل هذه أشخاصًا آخرين، فهي للقراءة فقط من خارج ZTools مهما كانت صلاحيات المفتاح: يُجاب `POST` أو `PATCH` أو `DELETE` بـ `405`. وتحتاج كلها إلى خانة **قراءة عناصر الفريق والعناصر المشتركة** (`shared:read`)، وكل منها `GET /<name>` لصفحة و`GET /<name>/{id}` لعنصر واحد.

| العنوان | ما يحتويه | الترتيب |
|---|---|---|
| `/teams` | الفرق التي تملكها أو تنتمي إليها: `name`،‏ `seats`،‏ `is_owner` | الاسم |
| `/team_members` | من في كل فريق، بـ `display_name` و`role`، مع `is_you`. دون عناوين بريد أو صور. رشّح عبر `team_id.eq` | تاريخ الانضمام |
| `/workspaces` | مساحات عمل لوحة المتابعة لديك بـ `name`، وأيها الافتراضية. لا تخطيطها | الأحدث تغييرًا |
| `/shared_links` | نتائج الأدوات التي شاركتها: معرّف الرابط، والأداة، والعنوان، ومستوى الظهور، وعدد مرات الفتح، وموعد انتهاء الصلاحية. لا ما يفتحه الرابط | الأحدث |
| `/shared_documents` | المستندات القانونية التي شاركتها برابط، مع عدد مرات الفتح والتصدير. لا نص المستند | الأحدث |
| `/comments` | التعليقات التي كتبتها على محتوى الأدوات المشارَك | الأحدث |
| `/reviews` | المراجعات التي كتبتها عن أدوات ZTools، مع تقييمها وعدد من وجدوها مفيدة | الأحدث |
| `/review_votes` | المراجعات التي وضعت عليها `helpful` أو `not-helpful` | الأحدث |
| `/product_votes` | المنتجات التي صوّتّ لها بـ `up` أو `down` | الأحدث |
| `/blog_posts` | المقالات المنشورة في مدونة ZTools: العنوان والمقتطف والوسوم و`url`. والمقال نفسه على `url` | الأحدث |

```bash
curl "$ZTOOLS_API/team_members?team_id.eq=2b6f9d3e-1a4c-4e7b-8f0a-3c5d7e9f1b2a" \
  -H "Authorization: Bearer $ZTOOLS_KEY"
```

## خطتك واستخدامك {#your-plan-and-use}

يقرأ كل مفتاح ومساعد هذه، دون تحديد خانة (`account:read`).

| العنوان | ما يحتويه |
|---|---|
| `GET /account` | عنصر واحد: `plan` خطتك كما يحددها ZTools، و`ztools_pro`، وأي خطة تجريبية ونهايتها، و`limits` حدود خطتك (`null` تعني بلا حد)، و`other_apps`: الحدود الأربعة للمفاتيح والطلبات في اليوم وعناوين الويب هوك والمساعدين، مع طلبات اليوم |
| `GET /usage` | استخدام Growth Suite لكل شهر ولكل حد، لك أو لفريقك، بدءًا من أحدث شهر |
| `GET /token` | ما المفتاح المستخدم في هذا الطلب وما النطاقات التي يحملها ([مثال](./access-keys.md#checking-what-a-key-can-do)) |

```bash
curl "$ZTOOLS_API/account" -H "Authorization: Bearer $ZTOOLS_KEY"
```

لا تظهر المدفوعات وعمليات الدفع ومعرّفات الفوترة هنا أبدًا.

## ما لا تقدمه API أبدًا {#what-the-api-never-serves}

تسجيلات Speak والملاحظات الصوتية، ومحادثات مساعد الذكاء الاصطناعي، ومفاتيح المزوّدين في Growth Suite، والمدفوعات، وبريدك الإلكتروني وتسجيل دخولك عبر Google، وتسجيل الدخول بخطوتين، والمفاتيح والأسرار والاتصالات نفسها، والإدارة، والبيانات الخاصة بالآخرين. لا يصل أي عنوان إليها، مهما حُدد للمفتاح.
