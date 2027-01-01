---
id: api
title: "ZTools का API"
description: "ZTools का REST API — मूल URL, Authorization हेडर, जवाब का ढाँचा, त्रुटियाँ, cursor वाले पेज, अनुरोधों की सीमाएँ, और हर रिसोर्स curl के उदाहरण के साथ।"
sidebar_label: "API"
sidebar_position: 2
topics: [developers, api, rest, openapi]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# ZTools का API

**ZTools API आपके अपने ZTools डेटा पर चलने वाला JSON REST API है।** हर अनुरोध में एक [एक्सेस कुंजी](./access-keys.md) होती है और वह एक ही मूल URL पर जाता है:

```text
https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1
```

मशीन के पढ़ने लायक विवरण [OpenAPI दस्तावेज़](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.json) है ([Markdown](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.md) में भी)। उसके लिए कुंजी नहीं चाहिए, और वह फ़ील्ड की उसी सूची से बनता है जिसे API देता है। नीचे के उदाहरण पहले shell के दो वेरिएबल सेट करते हैं:

```bash
export ZTOOLS_API="https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1"
export ZTOOLS_KEY="zt_pat_…"   # from Account → Other apps
```

## अनुरोध के साथ कुंजी भेजना {#signing-requests}

कुंजी को bearer token के रूप में भेजें:

```bash
curl "$ZTOOLS_API/presets" -H "Authorization: Bearer $ZTOOLS_KEY"
```

अनुरोध आपके नाम से काम करता है। उसे ठीक वही पंक्तियाँ दिखती हैं जो ZTools में आपको दिखती हैं, और वह भी सिर्फ़ उन हिस्सों में जिन पर कुंजी के लिए निशान लगा है। API आपके जोड़े हुए ऐप का साइन-इन टोकन भी लेता है; सहायक आम तौर पर उसकी जगह [MCP](./assistants.md) से ZTools तक पहुँचते हैं।

Body `Content-Type: application/json` के साथ JSON होती है, 64 KB तक। जो फ़ील्ड रिसोर्स की सूची में नहीं है, उसे नामंज़ूर किया जाता है, चुपचाप छोड़ा नहीं जाता।

## जवाब में क्या आता है {#what-comes-back}

एक आइटम `data` के अंदर आता है:

```json
{ "data": { "id": "3d0c7f52-9b1e-4f0a-8c6d-51a2e7b04f19", "name": "Brand colors", "tool_ids": ["color-picker", "contrast-checker"] } }
```

सूची एक पेज के रूप में आती है, `meta` के साथ:

```json
{ "data": [ { "id": "…" }, { "id": "…" } ], "meta": { "next_cursor": "eyJyIjoi…", "limit": 20 } }
```

बनाने पर जवाब `201` होता है, नए आइटम के साथ। हटाने पर `204`, बिना body के, या `202`, जब किसी सहायक ने माँगा हो (देखें: [हटाना](#removing))।

## त्रुटियाँ {#errors}

हर त्रुटि का ढाँचा एक जैसा है। `message` ऐसा वाक्य है, जिसे किसी को दिखाया जा सकता है; हमें लिखते समय `correlation_id` भी बताएँ।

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

| स्टेटस | `code` | कब |
|---|---|---|
| 400 | `invalid_request` | कोई फ़ील्ड नहीं है, उसकी अनुमति नहीं है या वह ग़लत रूप में है (`details.issues` हर एक की सूची देता है), body JSON नहीं है, या cursor का समय ख़त्म हो गया |
| 401 | `invalid_token` | कुंजी नहीं है, या वह ग़लत है, ख़त्म हो चुकी है या हटाई जा चुकी है |
| 403 | `scope_required` | कुंजी पर इसके लिए निशान नहीं लगा है। `details.scope` उस निशान का नाम बताता है जो चाहिए |
| 404 | `not_found` | आपके खाते पर इस id का कुछ नहीं है; किसी और की id और ग़लत बनावट वाली id पर भी यही जवाब है |
| 405 | `method_not_allowed` | पता मौजूद है, पर इस method के लिए नहीं, जैसे `/teams` पर `POST` |
| 409 | `conflict` | वह पहले से मौजूद है, जैसे ऐसा टूल जो पहले से पसंदीदा है |
| 413 | `payload_too_large` | Body 64 KB से बड़ी है |
| 429 | `rate_limited` | अनुरोध बहुत ज़्यादा हैं। `Retry-After` सेकंड रुकें |
| 500 | `internal` | हमारी ओर कुछ गड़बड़ हो गई |

## नतीजों के पेज {#pages-of-results}

सूची में 20 आइटम आते हैं, जब तक आप `limit` से 1 से 50 के बीच की संख्या न माँगें। और आइटम हों, तो `meta.next_cursor` में cursor होता है; उसे उसी query के साथ `cursor` में वापस भेजें। वह `null` हो, तो आपको सब मिल चुका है।

```bash
curl "$ZTOOLS_API/history?limit=50" -H "Authorization: Bearer $ZTOOLS_KEY"
curl "$ZTOOLS_API/history?limit=50&cursor=eyJyIjoi…" -H "Authorization: Bearer $ZTOOLS_KEY"
```

Cursor 15 मिनट चलता है और सिर्फ़ उसी query के लिए, जिससे वह बना। उसके बाद उसके बिना फिर से शुरू करें।

हर सूची का एक तय क्रम है, जो नीचे उसके रिसोर्स के साथ लिखा है। कुछ सूचियों में फ़िल्टर लगता है, `field.eq=value` के रूप में।

## अनुरोधों की सीमाएँ {#rate-limits}

- हर कुंजी या सहायक के लिए **हर मिनट 120 अनुरोध**, ताकि बेक़ाबू लूप जल्दी रुक जाए।
- आपके लिए **रोज़ के अनुरोध**, हर कुंजी और सहायक को मिलाकर: मुफ़्त पर 5,000, ZTools Pro, Growth Pro और Growth Pro Team पर 50,000, Growth Ultimate और Growth Ultimate Team पर 1,00,000। दिन UTC की आधी रात को फिर शुरू होता है।

जवाबों में `RateLimit-Limit`, `RateLimit-Remaining` और `RateLimit-Reset` होते हैं (दोनों सीमाओं में से जो पहले भरने वाली है, उसके फिर शुरू होने में बचे सेकंड)। `429` के साथ `Retry-After` भी आता है। नामंज़ूर अनुरोध भी गिने जाते हैं, इसलिए लगातार दोबारा भेजते रहने से नामंज़ूरी ही मिलती रहेगी।

## हटाना {#removing}

**हटाना** के निशान वाली कुंजी से `DELETE` आइटम को तुरंत हटाता है और जवाब `204` होता है।

जब सहायक कुछ हटाने को कहे, तो कुछ भी तुरंत नहीं जाता। API का जवाब `202` होता है:

```json
{
  "data": {
    "status": "pending_confirmation",
    "confirm_url": "https://ztools.zaions.com/developers/confirm/8a41c0d2-7e5b-4f3a-9c18-0b6d2e9f7a35",
    "expires_at": "2026-11-21T09:40:00.000Z"
  }
}
```

आप लिंक खोलते हैं, देखते हैं कि उसमें क्या है और उसके साथ क्या जाएगा, और **हटाएँ** या **रहने दें** चुनते हैं। अनुरोध 10 मिनट बाद ख़त्म हो जाता है और कुछ नहीं हटता। ज़्यादा जानकारी [सहायक](./assistants.md#removing-waits-for-your-yes) में है।

## आपका ZTools डेटा {#your-ztools-data}

हर हिस्सा अपने `:read` निशान से पढ़ा जाता है, `:write` से बनाया और बदला जाता है, और `:delete` से हटाया जाता है।

### पसंदीदा {#favorites}

दिल दबाकर सहेजे गए टूल, आपके अपने क्रम में (`sort_order`)। पसंदीदा की id टूल की ही id है, वही जो उसके ZTools पते में है।

| | |
|---|---|
| पते | `GET /favorites` · `POST /favorites` · `GET`, `PATCH`, `DELETE /favorites/{tool_id}` |
| फ़ील्ड | `id`, `tool_id`, `sort_order`, `added_at`, `updated_at` |
| आप क्या भेजते हैं | `tool_id` (ज़रूरी), `sort_order` |

```bash
curl -X POST "$ZTOOLS_API/favorites" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"tool_id": "json-formatter"}'

curl -X DELETE "$ZTOOLS_API/favorites/json-formatter" -H "Authorization: Bearer $ZTOOLS_KEY"
```

### प्रीसेट {#presets}

टूल की वे सेटिंग, जिन्हें आपने नाम देकर सहेजा, सबसे नया बदलाव पहले। `data` में सेटिंग वैसी ही रहती हैं जैसी टूल उन्हें रखता है; `usage_count` ZTools गिनता है। प्रीसेट का टूल बनाते समय तय होता है और बदला नहीं जा सकता।

| | |
|---|---|
| पते | `GET /presets` · `POST /presets` · `GET`, `PATCH`, `DELETE /presets/{id}` |
| फ़िल्टर | `tool_id.eq` |
| फ़ील्ड | `id`, `tool_id`, `name`, `description`, `tags`, `data`, `usage_count`, `created_at`, `updated_at` |
| आप क्या भेजते हैं | `tool_id`, `name`, `data` (बनाते समय तीनों ज़रूरी), `description`, `tags` |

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

`data` के अंदर की कुंजियाँ हर टूल की अपनी हैं और टूल-टूल में अलग होती हैं। लिखने से पहले ZTools में बनाया कोई प्रीसेट पढ़कर उसकी बनावट देख लें।

### इतिहास और टैग {#history-and-tags}

टूल के सहेजे हुए रन, सबसे नया पहले (`ran_at`)। रन के `input`, `output` और `options` सहेजते समय तय हो जाते हैं। उसके बाद सिर्फ़ `note`, `tags`, `is_pinned` और `is_archived` बदलते हैं, जैसे ऐप में। इतिहास के टैग की अपनी अलग सूची है, नाम के क्रम में।

| | |
|---|---|
| पते | `GET /history` · `POST /history` · `GET`, `PATCH`, `DELETE /history/{id}` · `GET /history_tags` · `POST /history_tags` · `GET`, `PATCH`, `DELETE /history_tags/{id}` |
| इतिहास के फ़ील्ड | `id`, `tool_id`, `input`, `output`, `options`, `operation`, `processing_ms`, `note`, `tags`, `is_pinned`, `is_archived`, `ran_at`, `updated_at` |
| टैग के फ़ील्ड | `id`, `name`, `color`, `created_at`, `updated_at` |
| आप क्या भेजते हैं | इतिहास: `tool_id` (ज़रूरी), फिर इनमें से कोई भी: `input`, `output`, `options`, `operation`, `processing_ms`, `note`, `tags`, `is_pinned`, `is_archived` · टैग: `name` (ज़रूरी), `color` |

```bash
curl -X PATCH "$ZTOOLS_API/history/5c9e0a1b-2d3f-4a5b-8c7d-6e9f0a1b2c3d" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"note": "Invoice export for October", "is_pinned": true}'
```

### संग्रह {#collections}

एक तरह के काम के लिए साथ रखे गए टूल, आपके अपने क्रम में। `tool_ids` टूल की सूची उनकी id से देता है।

| | |
|---|---|
| पते | `GET /collections` · `POST /collections` · `GET`, `PATCH`, `DELETE /collections/{id}` |
| फ़ील्ड | `id`, `name`, `description`, `icon`, `color`, `tool_ids`, `sort_order`, `created_at`, `updated_at` |
| आप क्या भेजते हैं | `name` (ज़रूरी), `description`, `icon`, `color`, `tool_ids`, `sort_order` |

```bash
curl -X POST "$ZTOOLS_API/collections" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Brand colors", "tool_ids": ["color-picker", "contrast-checker"]}'
```

संग्रह हटाने से सिर्फ़ समूह हटता है। उसके अंदर के टूल बने रहते हैं।

### वर्कफ़्लो {#workflows}

टूल की आपकी बनाई कड़ियाँ, सबसे नया बदलाव पहले। `nodes` में चरण और उनकी सेटिंग होती हैं, `edges` में यह कि एक चरण का आउटपुट अगले तक कैसे जाता है। `run_count` ZTools गिनता है। `is_public` चालू करने पर लिंक वाला कोई भी उसे खोल और कॉपी कर सकता है, जैसे ऐप में शेयर करने पर होता है। यहाँ सिर्फ़ आपके अपने वर्कफ़्लो हैं।

| | |
|---|---|
| पते | `GET /workflows` · `POST /workflows` · `GET`, `PATCH`, `DELETE /workflows/{id}` |
| फ़ील्ड | `id`, `name`, `description`, `nodes`, `edges`, `is_public`, `author_name`, `run_count`, `created_at`, `updated_at` |
| आप क्या भेजते हैं | `name`, `nodes`, `edges` (बनाते समय तीनों ज़रूरी), `description`, `is_public`, `author_name` |

```bash
curl -X PATCH "$ZTOOLS_API/workflows/0e4a8b2c-6d1f-4c3e-a5b7-9f8e7d6c5b4a" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Resize, compress, rename"}'
```

### डायनैमिक QR कोड और उनके स्कैन {#dynamic-qr-codes}

आपके डायनैमिक QR कोड, सबसे नया पहले। कोड की id वही कोड है, जो उसकी इमेज से खुलने वाले छोटे लिंक में है। `destination` वह `http` या `https` पता है, जहाँ स्कैन लोगों को ले जाता है; `is_active` बंद करने पर कोड रुक जाता है और स्कैन पर एक सूचना दिखती है। `scan_count` और `last_scan_at` ZTools रखता है।

स्कैन सिर्फ़ पढ़े जा सकते हैं, सबसे नया पहले, और `code.eq` से किसी एक कोड के छाँटे जा सकते हैं। हर स्कैन में समय होता है, और मोटे तौर पर जगह और डिवाइस। ZTools कोई IP पता नहीं रखता।

| | |
|---|---|
| पते | `GET /qr_codes` · `POST /qr_codes` · `GET`, `PATCH`, `DELETE /qr_codes/{code}` · `GET /qr_scans` |
| कोड के फ़ील्ड | `id`, `label`, `destination`, `is_active`, `scan_count`, `last_scan_at`, `created_at`, `updated_at` |
| स्कैन के फ़ील्ड | `id`, `code`, `scanned_at`, `country`, `region`, `city`, `device`, `os`, `browser`, `referer_host` |
| आप क्या भेजते हैं | `destination` (ज़रूरी), `label`, `is_active` |

छपे हुए कोड को नई जगह ले जाएँ:

```bash
curl -X PATCH "$ZTOOLS_API/qr_codes/k7Qp2x" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"destination": "https://example.com/menu-winter"}'
```

उसके नए स्कैन पढ़ें:

```bash
curl "$ZTOOLS_API/qr_scans?code.eq=k7Qp2x&limit=50" -H "Authorization: Bearer $ZTOOLS_KEY"
```

कोड हटाने पर उसके स्कैन भी हट जाते हैं, और छपी हुई प्रति लोगों को आगे भेजना बंद कर देती है।

### निगरानी वाली साइटें {#tracked-sites}

वे साइटें, जहाँ आप AI बॉट की विज़िट गिनते हैं, सबसे नई पहले। `site_key` आपके विज़िबिलिटी पिक्सेल की कुंजी है, जिसे ZTools बनाता है। बॉट की रोज़ की गिनती ऐप में ही रहती है।

| | |
|---|---|
| पते | `GET /tracked_sites` · `POST /tracked_sites` · `GET`, `PATCH`, `DELETE /tracked_sites/{id}` |
| फ़ील्ड | `id`, `name`, `url`, `site_key`, `created_at` |
| आप क्या भेजते हैं | `name`, `url` (दोनों ज़रूरी) |

```bash
curl -X POST "$ZTOOLS_API/tracked_sites" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Shop", "url": "https://shop.example.com"}'
```

### आपकी पसंद {#preferences}

हर हिस्से के लिए सेटिंग का एक ऑब्जेक्ट: `accessibility`, `i18n`, `appTheme`, `pushNotifications` और `notifications`। id उस हिस्से का नाम है। "आपकी पसंद" पढ़ी और बदली जाती है, हटाई कभी नहीं।

| | |
|---|---|
| पते | `GET /preferences` · `POST /preferences` · `GET`, `PATCH /preferences/{area}` |
| फ़ील्ड | `id`, `key`, `value`, `updated_at` |
| आप क्या भेजते हैं | बनाते समय `key` और `value`; बदलते समय `value` |

```bash
curl "$ZTOOLS_API/preferences/appTheme" -H "Authorization: Bearer $ZTOOLS_KEY"
```

`value` उस हिस्से की सेटिंग है, जैसी ऐप उन्हें रखता है। एक सेटिंग बदलने के लिए उस हिस्से को पढ़ें, वही एक कुंजी बदलें, और पूरा ऑब्जेक्ट `value` के रूप में वापस भेजें।

### सूचनाएँ {#notifications}

आपका ZTools इनबॉक्स, सबसे नया पहले। इसे पढ़ा जा सकता है, किसी आइटम को पढ़ा या बिना पढ़ा माना जा सकता है, और साफ़ किया जा सकता है। सूचनाएँ ZTools लिखता है; API कोई सूचना नहीं बना सकता।

| | |
|---|---|
| पते | `GET /notifications` · `GET`, `PATCH`, `DELETE /notifications/{id}` |
| फ़ील्ड | `id`, `type`, `title`, `body`, `priority`, `severity`, `action_url`, `action_text`, `source`, `expires_at`, `read_at`, `created_at` |
| आप क्या भेजते हैं | `read_at`: समय भेजने पर पढ़ा हुआ, `null` भेजने पर बिना पढ़ा |

```bash
curl -X PATCH "$ZTOOLS_API/notifications/9a8b7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"read_at": "2026-11-21T09:30:00Z"}'
```

## शेयर किया हुआ, सिर्फ़ पढ़ना {#shared-read-only}

इनमें दूसरे लोग भी शामिल हैं, इसलिए ZTools के बाहर से ये सिर्फ़ पढ़े जा सकते हैं, कुंजी चाहे जो कहे: `POST`, `PATCH` या `DELETE` का जवाब `405` होता है। इन सबके लिए **टीम की और शेयर की हुई चीज़ें पढ़ना** का निशान (`shared:read`) चाहिए, और हर एक में पेज के लिए `GET /<name>` है और एक आइटम के लिए `GET /<name>/{id}`।

| पता | इसमें क्या है | क्रम |
|---|---|---|
| `/teams` | वे टीमें, जो आपकी हैं या जिनमें आप हैं: `name`, `seats`, `is_owner` | नाम |
| `/team_members` | हर टीम में कौन-कौन है, `display_name` और `role` के साथ, और `is_you`। ईमेल या फ़ोटो नहीं। `team_id.eq` से छाँटें | जुड़ने का समय |
| `/workspaces` | आपके डैशबोर्ड के कार्यस्थान, `name` के साथ, और उनमें डिफ़ॉल्ट कौन-सा है। उनका लेआउट नहीं | सबसे नया बदलाव |
| `/shared_links` | आपके शेयर किए हुए टूल के नतीजे: लिंक की id, टूल, शीर्षक, किसे दिखता है, कितनी बार खोला गया और कब ख़त्म होगा। उससे जो खुलता है, वह नहीं | सबसे नया |
| `/shared_documents` | लिंक से शेयर किए हुए आपके कानूनी दस्तावेज़, खोलने और एक्सपोर्ट की गिनती के साथ। दस्तावेज़ का टेक्स्ट नहीं | सबसे नया |
| `/comments` | शेयर की हुई टूल सामग्री पर आपकी लिखी टिप्पणियाँ | सबसे नया |
| `/reviews` | ZTools के टूल की आपकी लिखी समीक्षाएँ, उनकी रेटिंग और मददगार मानने वालों की गिनती के साथ | सबसे नया |
| `/review_votes` | वे समीक्षाएँ, जिन्हें आपने `helpful` या `not-helpful` माना | सबसे नया |
| `/product_votes` | वे प्रोडक्ट, जिन्हें आपने `up` या `down` वोट दिया | सबसे नया |
| `/blog_posts` | ZTools ब्लॉग की प्रकाशित पोस्ट: शीर्षक, अंश, टैग और `url`। पूरा लेख `url` पर है | सबसे नया |

```bash
curl "$ZTOOLS_API/team_members?team_id.eq=2b6f9d3e-1a4c-4e7b-8f0a-3c5d7e9f1b2a" \
  -H "Authorization: Bearer $ZTOOLS_KEY"
```

## आपका प्लान और इस्तेमाल {#your-plan-and-use}

हर कुंजी और सहायक इन्हें पढ़ता है, बिना किसी निशान के (`account:read`)।

| पता | इसमें क्या है |
|---|---|
| `GET /account` | एक आइटम: आपका `plan`, जैसा ZTools उसे तय करता है, `ztools_pro`, कोई ट्रायल प्लान हो तो वह और उसकी अंतिम तारीख़, आपके प्लान की `limits` (`null` यानी कोई सीमा नहीं), और `other_apps`: कुंजियों, रोज़ के अनुरोधों, वेबहुक पतों और सहायकों की चार सीमाएँ, आज के अनुरोधों के साथ |
| `GET /usage` | Growth Suite का इस्तेमाल, महीने और सीमा के हिसाब से, आपका या आपकी टीम का, सबसे नया महीना पहले |
| `GET /token` | इस अनुरोध की कुंजी क्या है और उसके पास कौन-से scopes हैं ([उदाहरण](./access-keys.md#checking-what-a-key-can-do)) |

```bash
curl "$ZTOOLS_API/account" -H "Authorization: Bearer $ZTOOLS_KEY"
```

भुगतान, चेकआउट और बिलिंग की id यहाँ कभी नहीं होतीं।

## API जो कभी नहीं देता {#what-the-api-never-serves}

Speak रिकॉर्डिंग और वॉइस नोट, AI सहायक की बातचीत, Growth Suite की प्रदाता कुंजियाँ, भुगतान, आपका ईमेल और Google साइन-इन, दो चरणों वाला साइन-इन, ख़ुद कुंजियाँ, सीक्रेट और कनेक्शन, एडमिन, और दूसरे लोगों का निजी डेटा। कोई पता इन तक नहीं पहुँचता, कुंजी पर चाहे जो निशान लगे हों।
