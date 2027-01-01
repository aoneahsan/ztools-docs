---
id: api
title: "API для данных ZTools"
description: "REST API ZTools: базовый URL, заголовок Authorization, формат ответа, ошибки, страницы по курсору, ограничения частоты и все ресурсы с примерами curl."
sidebar_label: "API"
sidebar_position: 2
topics: [developers, api, rest, openapi]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# API для данных ZTools

**API ZTools — это REST API на JSON для ваших собственных данных ZTools.** В каждом запросе есть [ключ доступа](./access-keys.md), и все запросы идут на один базовый URL:

```text
https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1
```

Описание для программ — [документ OpenAPI](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.json) (есть и в [Markdown](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.md)). Ключ для него не нужен, и собран он из того же списка полей, который отдаёт API. В примерах ниже сначала задаются две переменные оболочки:

```bash
export ZTOOLS_API="https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1"
export ZTOOLS_KEY="zt_pat_…"   # from Account → Other apps
```

## Как подписывать запросы {#signing-requests}

Передавайте ключ как bearer-токен:

```bash
curl "$ZTOOLS_API/presets" -H "Authorization: Bearer $ZTOOLS_KEY"
```

Запрос действует от вашего имени. Он видит ровно те строки, которые видите в ZTools вы, и только в тех частях, что отмечены для ключа. API принимает и токен входа приложения, которое вы подключили; помощники обычно обращаются к ZTools через [MCP](./assistants.md).

Тело запроса — JSON с `Content-Type: application/json`, до 64 КБ. Поле, которого нет в ресурсе, отклоняется, а не пропускается молча.

## Что приходит в ответ {#what-comes-back}

Одна запись приходит внутри `data`:

```json
{ "data": { "id": "3d0c7f52-9b1e-4f0a-8c6d-51a2e7b04f19", "name": "Brand colors", "tool_ids": ["color-picker", "contrast-checker"] } }
```

Список приходит страницей, с `meta`:

```json
{ "data": [ { "id": "…" }, { "id": "…" } ], "meta": { "next_cursor": "eyJyIjoi…", "limit": 20 } }
```

На создание приходит `201` с новой записью. На удаление — `204` без тела или `202`, если об удалении попросил помощник (см. [Удаление](#removing)).

## Ошибки {#errors}

Все ошибки выглядят одинаково. `message` — фраза, которую можно показать человеку; укажите `correlation_id`, когда пишете нам.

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

| Статус | `code` | Когда |
|---|---|---|
| 400 | `invalid_request` | Поля нет, оно не разрешено или неверного вида (каждое перечислено в `details.issues`), тело — не JSON или истёк срок курсора |
| 401 | `invalid_token` | Ключа нет либо он неверный, просроченный или удалённый |
| 403 | `scope_required` | Для этого у ключа нет отметки. Нужная названа в `details.scope` |
| 404 | `not_found` | В вашем аккаунте нет ничего с таким id; так же отвечает чужой id и неправильно записанный |
| 405 | `method_not_allowed` | Адрес есть, но не для этого метода, например `POST` к `/teams` |
| 409 | `conflict` | Это уже есть, например инструмент уже в избранном |
| 413 | `payload_too_large` | Тело больше 64 КБ |
| 429 | `rate_limited` | Слишком много запросов. Подождите столько секунд, сколько указано в `Retry-After` |
| 500 | `internal` | Что-то сломалось на нашей стороне |

## Страницы результатов {#pages-of-results}

Списки возвращают 20 записей, если не попросить от 1 до 50 через `limit`. Если есть ещё, в `meta.next_cursor` лежит курсор; передайте его как `cursor` с тем же запросом. Если там `null`, вы получили всё.

```bash
curl "$ZTOOLS_API/history?limit=50" -H "Authorization: Bearer $ZTOOLS_KEY"
curl "$ZTOOLS_API/history?limit=50&cursor=eyJyIjoi…" -H "Authorization: Bearer $ZTOOLS_KEY"
```

Курсор действует 15 минут и только для запроса, который его создал. Потом начните заново без него.

У каждого списка один постоянный порядок, он назван ниже у ресурса. Некоторые списки принимают фильтр в виде `field.eq=value`.

## Ограничения частоты {#rate-limits}

- **120 запросов в минуту** на каждый ключ или помощника, чтобы зациклившийся скрипт остановился рано.
- **Запросы в день** считаются на вас, по всем ключам и помощникам вместе: 5 000 на бесплатном тарифе, 50 000 на ZTools Pro, Growth Pro и Growth Pro Team, 100 000 на Growth Ultimate и Growth Ultimate Team. Новый день начинается в полночь по UTC.

В ответах есть `RateLimit-Limit`, `RateLimit-Remaining` и `RateLimit-Reset` (сколько секунд до обновления более строгого из двух ограничений). В ответе `429` есть ещё `Retry-After`. Отклонённые запросы тоже считаются, поэтому повторы без паузы будут отклоняться и дальше.

## Удаление {#removing}

С ключом, у которого отмечено **Удаление**, `DELETE` сразу удаляет запись и возвращает `204`.

Когда удалить что-то просит помощник, сразу ничего не исчезает. API возвращает `202`:

```json
{
  "data": {
    "status": "pending_confirmation",
    "confirm_url": "https://ztools.zaions.com/developers/confirm/8a41c0d2-7e5b-4f3a-9c18-0b6d2e9f7a35",
    "expires_at": "2026-11-21T09:40:00.000Z"
  }
}
```

Вы открываете ссылку, видите, что внутри и что исчезнет вместе с этим, и нажимаете **Удалить** или **Оставить**. Запрос действует 10 минут, потом истекает, и ничего не удаляется. Подробнее — в разделе [Помощники](./assistants.md#removing-waits-for-your-yes).

## Ваши данные ZTools {#your-ztools-data}

Каждая часть читается с отметкой `:read`, создаётся и изменяется с `:write`, удаляется с `:delete`.

### Избранное {#favorites}

Инструменты, отмеченные сердечком, в вашем порядке (`sort_order`). Id записи избранного — это id инструмента, тот же, что в его адресе в ZTools.

| | |
|---|---|
| Адреса | `GET /favorites` · `POST /favorites` · `GET`, `PATCH`, `DELETE /favorites/{tool_id}` |
| Поля | `id`, `tool_id`, `sort_order`, `added_at`, `updated_at` |
| Вы отправляете | `tool_id` (обязательно), `sort_order` |

```bash
curl -X POST "$ZTOOLS_API/favorites" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"tool_id": "json-formatter"}'

curl -X DELETE "$ZTOOLS_API/favorites/json-formatter" -H "Authorization: Bearer $ZTOOLS_KEY"
```

### Пресеты {#presets}

Настройки инструментов, которые вы сохранили и назвали; сначала недавно изменённые. В `data` лежат настройки в том виде, в каком их хранит инструмент; `usage_count` считает ZTools. Инструмент пресета задаётся при создании, изменить его нельзя.

| | |
|---|---|
| Адреса | `GET /presets` · `POST /presets` · `GET`, `PATCH`, `DELETE /presets/{id}` |
| Фильтр | `tool_id.eq` |
| Поля | `id`, `tool_id`, `name`, `description`, `tags`, `data`, `usage_count`, `created_at`, `updated_at` |
| Вы отправляете | `tool_id`, `name`, `data` (все обязательны при создании), `description`, `tags` |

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

Ключи внутри `data` у каждого инструмента свои. Прежде чем писать пресет, прочитайте тот, что создали в ZTools, и посмотрите на его вид.

### История и теги {#history-and-tags}

Запуски инструментов, которые вы сохранили, сначала новые (`ran_at`). `input`, `output` и `options` задаются при сохранении запуска. После этого меняются только `note`, `tags`, `is_pinned` и `is_archived`, как в приложении. Теги истории — отдельный список, по алфавиту.

| | |
|---|---|
| Адреса | `GET /history` · `POST /history` · `GET`, `PATCH`, `DELETE /history/{id}` · `GET /history_tags` · `POST /history_tags` · `GET`, `PATCH`, `DELETE /history_tags/{id}` |
| Поля истории | `id`, `tool_id`, `input`, `output`, `options`, `operation`, `processing_ms`, `note`, `tags`, `is_pinned`, `is_archived`, `ran_at`, `updated_at` |
| Поля тегов | `id`, `name`, `color`, `created_at`, `updated_at` |
| Вы отправляете | история: `tool_id` (обязательно), затем любые из `input`, `output`, `options`, `operation`, `processing_ms`, `note`, `tags`, `is_pinned`, `is_archived` · теги: `name` (обязательно), `color` |

```bash
curl -X PATCH "$ZTOOLS_API/history/5c9e0a1b-2d3f-4a5b-8c7d-6e9f0a1b2c3d" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"note": "Invoice export for October", "is_pinned": true}'
```

### Подборки {#collections}

Инструменты, собранные для одного вида задач, в вашем порядке. В `tool_ids` перечислены id инструментов.

| | |
|---|---|
| Адреса | `GET /collections` · `POST /collections` · `GET`, `PATCH`, `DELETE /collections/{id}` |
| Поля | `id`, `name`, `description`, `icon`, `color`, `tool_ids`, `sort_order`, `created_at`, `updated_at` |
| Вы отправляете | `name` (обязательно), `description`, `icon`, `color`, `tool_ids`, `sort_order` |

```bash
curl -X POST "$ZTOOLS_API/collections" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Brand colors", "tool_ids": ["color-picker", "contrast-checker"]}'
```

При удалении подборки удаляется только сама группировка. Инструменты из неё остаются.

### Рабочие процессы {#workflows}

Цепочки инструментов, которые вы собрали; сначала недавно изменённые. В `nodes` лежат шаги и их настройки, в `edges` — как результат одного шага передаётся следующему. `run_count` считает ZTools. С `is_public` открыть и скопировать процесс может любой, у кого есть ссылка, как при публикации в приложении. Здесь только ваши собственные рабочие процессы.

| | |
|---|---|
| Адреса | `GET /workflows` · `POST /workflows` · `GET`, `PATCH`, `DELETE /workflows/{id}` |
| Поля | `id`, `name`, `description`, `nodes`, `edges`, `is_public`, `author_name`, `run_count`, `created_at`, `updated_at` |
| Вы отправляете | `name`, `nodes`, `edges` (все обязательны при создании), `description`, `is_public`, `author_name` |

```bash
curl -X PATCH "$ZTOOLS_API/workflows/0e4a8b2c-6d1f-4c3e-a5b7-9f8e7d6c5b4a" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Resize, compress, rename"}'
```

### Динамические QR-коды и их сканы {#dynamic-qr-codes}

Ваши динамические QR-коды, сначала новые. Id кода — это код в короткой ссылке, которую открывает его картинка. `destination` — куда скан ведёт людей, адрес `http` или `https`; если выключить `is_active`, код встаёт на паузу и скан вместо перехода показывает уведомление. `scan_count` и `last_scan_at` ведёт ZTools.

Сканы только для чтения, сначала новые, фильтр по коду — `code.eq`. У каждого есть время, примерное место и устройство. IP-адреса ZTools не хранит.

| | |
|---|---|
| Адреса | `GET /qr_codes` · `POST /qr_codes` · `GET`, `PATCH`, `DELETE /qr_codes/{code}` · `GET /qr_scans` |
| Поля кода | `id`, `label`, `destination`, `is_active`, `scan_count`, `last_scan_at`, `created_at`, `updated_at` |
| Поля скана | `id`, `code`, `scanned_at`, `country`, `region`, `city`, `device`, `os`, `browser`, `referer_host` |
| Вы отправляете | `destination` (обязательно), `label`, `is_active` |

Направить напечатанный код на новый адрес:

```bash
curl -X PATCH "$ZTOOLS_API/qr_codes/k7Qp2x" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"destination": "https://example.com/menu-winter"}'
```

Прочитать его последние сканы:

```bash
curl "$ZTOOLS_API/qr_scans?code.eq=k7Qp2x&limit=50" -H "Authorization: Bearer $ZTOOLS_KEY"
```

При удалении кода удаляются и его сканы, а напечатанная копия перестаёт вести людей дальше.

### Отслеживаемые сайты {#tracked-sites}

Сайты, где вы считаете визиты ИИ-роботов, сначала новые. `site_key` — ключ в вашем пикселе видимости, его создаёт ZTools. Подсчёт роботов по дням остаётся в приложении.

| | |
|---|---|
| Адреса | `GET /tracked_sites` · `POST /tracked_sites` · `GET`, `PATCH`, `DELETE /tracked_sites/{id}` |
| Поля | `id`, `name`, `url`, `site_key`, `created_at` |
| Вы отправляете | `name`, `url` (оба обязательны) |

```bash
curl -X POST "$ZTOOLS_API/tracked_sites" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Shop", "url": "https://shop.example.com"}'
```

### Настройки {#preferences}

По одному объекту настроек на каждую область: `accessibility`, `i18n`, `appTheme`, `pushNotifications` и `notifications`. Id — это имя области. Настройки читаются и изменяются, но никогда не удаляются.

| | |
|---|---|
| Адреса | `GET /preferences` · `POST /preferences` · `GET`, `PATCH /preferences/{area}` |
| Поля | `id`, `key`, `value`, `updated_at` |
| Вы отправляете | `key` и `value` при создании; `value` при изменении |

```bash
curl "$ZTOOLS_API/preferences/appTheme" -H "Authorization: Bearer $ZTOOLS_KEY"
```

`value` — настройки области в том виде, в каком их хранит приложение. Чтобы изменить одну настройку, прочитайте область, поменяйте этот ключ и отправьте весь объект обратно в `value`.

### Уведомления {#notifications}

Ваши входящие в ZTools, сначала новые. Их можно читать, отмечать прочитанными и непрочитанными и очищать. Уведомления пишет ZTools; создать их через API нельзя.

| | |
|---|---|
| Адреса | `GET /notifications` · `GET`, `PATCH`, `DELETE /notifications/{id}` |
| Поля | `id`, `type`, `title`, `body`, `priority`, `severity`, `action_url`, `action_text`, `source`, `expires_at`, `read_at`, `created_at` |
| Вы отправляете | `read_at`: со временем запись считается прочитанной, с `null` — непрочитанной |

```bash
curl -X PATCH "$ZTOOLS_API/notifications/9a8b7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"read_at": "2026-11-21T09:30:00Z"}'
```

## Общее, только чтение {#shared-read-only}

Здесь участвуют другие люди, поэтому извне ZTools это доступно только для чтения, что бы ни было отмечено у ключа: на `POST`, `PATCH` или `DELETE` приходит `405`. Везде нужна отметка **Чтение командных и общих данных** (`shared:read`), и у каждого есть `GET /<name>` для страницы и `GET /<name>/{id}` для одной записи.

| Адрес | Что внутри | Порядок сортировки |
|---|---|---|
| `/teams` | Команды, которыми вы владеете или в которых состоите: `name`, `seats`, `is_owner` | по названию |
| `/team_members` | Кто состоит в каждой команде: `display_name` и `role`, с `is_you`. Без email и фото. Фильтр — `team_id.eq` | по дате вступления |
| `/workspaces` | Рабочие пространства вашей панели: `name` и какое из них основное. Без раскладки | сначала недавно изменённые |
| `/shared_links` | Результаты инструментов, которыми вы поделились: id ссылки, инструмент, заголовок, видимость, сколько раз открывали и когда закончится срок. Без содержимого | сначала новые |
| `/shared_documents` | Юридические документы, которыми вы поделились по ссылке, с числом открытий и выгрузок. Без текста документа | сначала новые |
| `/comments` | Ваши комментарии к общим материалам инструментов | сначала новые |
| `/reviews` | Ваши отзывы об инструментах ZTools, с оценкой и числом отметок «полезно» | сначала новые |
| `/review_votes` | Отзывы, которые вы отметили как `helpful` или `not-helpful` | сначала новые |
| `/product_votes` | Продукты, за которые вы проголосовали `up` или `down` | сначала новые |
| `/blog_posts` | Публикации блога ZTools: заголовок, отрывок, теги и `url`. Сама статья лежит по адресу `url` | сначала новые |

```bash
curl "$ZTOOLS_API/team_members?team_id.eq=2b6f9d3e-1a4c-4e7b-8f0a-3c5d7e9f1b2a" \
  -H "Authorization: Bearer $ZTOOLS_KEY"
```

## Ваш тариф и расход {#your-plan-and-use}

Это читает любой ключ и помощник, без отметки (`account:read`).

| Адрес | Что внутри |
|---|---|
| `GET /account` | Одна запись: ваш `plan`, как его определяет ZTools, `ztools_pro`, пробный тариф и его окончание, если он есть, `limits` вашего тарифа (`null` значит «без ограничений») и `other_apps`: четыре лимита — на ключи, запросы в день, адреса вебхуков и помощников — и число запросов за сегодня |
| `GET /usage` | Расход Growth Suite по месяцам и лимитам, ваш или вашей команды, сначала новые месяцы |
| `GET /token` | Что за ключ в этом запросе и какие у него области доступа ([пример](./access-keys.md#checking-what-a-key-can-do)) |

```bash
curl "$ZTOOLS_API/account" -H "Authorization: Bearer $ZTOOLS_KEY"
```

Платежей, оформления оплаты и id счетов здесь не бывает.

## Чего API не отдаёт никогда {#what-the-api-never-serves}

Записи Speak и голосовые заметки, разговоры с ИИ-помощником, ключи поставщиков Growth Suite, платежи, ваш email и вход через Google, двухэтапный вход, сами ключи, секреты и подключения, панель администратора и личные записи других людей. Ни один адрес к ним не ведёт, что бы ни было отмечено у ключа.
