---
id: api
title: "La API de ZTools"
description: "La API REST de ZTools: URL base, el encabezado Authorization, el formato de las respuestas, errores, páginas con cursor, límites de solicitudes y cada recurso con un ejemplo en curl."
sidebar_label: "La API"
sidebar_position: 2
topics: [developers, api, rest, openapi]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# La API de ZTools

**La API de ZTools es una API REST en JSON sobre tus propios datos de ZTools.** Cada solicitud lleva una [clave de acceso](./access-keys.md) y va a una sola URL base:

```text
https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1
```

La descripción para máquinas es el [documento OpenAPI](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.json) (también en [Markdown](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.md)). No necesita clave y se genera a partir de la misma lista de campos que entrega la API. Los ejemplos de abajo definen primero dos variables de shell:

```bash
export ZTOOLS_API="https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1"
export ZTOOLS_KEY="zt_pat_…"   # from Account → Other apps
```

## Autenticar las solicitudes {#signing-requests}

Envía la clave como token bearer:

```bash
curl "$ZTOOLS_API/presets" -H "Authorization: Bearer $ZTOOLS_KEY"
```

Una solicitud actúa en tu nombre. Ve exactamente las filas que tú ves en ZTools, y solo en las partes marcadas para la clave. La API también acepta el token de inicio de sesión de una aplicación que conectaste; los asistentes suelen llegar a ZTools por [MCP](./assistants.md).

El cuerpo va en JSON con `Content-Type: application/json`, hasta 64 KB. Un campo que el recurso no incluye se rechaza, nunca se ignora.

## Qué se devuelve {#what-comes-back}

Un elemento llega dentro de `data`:

```json
{ "data": { "id": "3d0c7f52-9b1e-4f0a-8c6d-51a2e7b04f19", "name": "Brand colors", "tool_ids": ["color-picker", "contrast-checker"] } }
```

Una lista llega como una página, con `meta`:

```json
{ "data": [ { "id": "…" }, { "id": "…" } ], "meta": { "next_cursor": "eyJyIjoi…", "limit": 20 } }
```

Una creación responde `201` con el elemento nuevo. Una eliminación responde `204` sin cuerpo, o `202` si la pidió un asistente (consulta [Eliminar](#removing)).

## Errores {#errors}

Todos los errores tienen la misma forma. `message` es una frase que puedes mostrarle a una persona; cita `correlation_id` cuando nos escribas.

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

| Estado | `code` | Cuándo |
|---|---|---|
| 400 | `invalid_request` | Falta un campo, no está permitido o tiene la forma equivocada (`details.issues` los enumera), el cuerpo no es JSON o un cursor venció |
| 401 | `invalid_token` | No hay clave, o la clave es incorrecta, venció o se eliminó |
| 403 | `scope_required` | La clave no tiene marcada la casilla para esto. `details.scope` indica cuál necesita |
| 404 | `not_found` | No hay nada con ese id en tu cuenta; incluye el id de otra persona y uno mal formado |
| 405 | `method_not_allowed` | La dirección existe, pero no para este método, como un `POST` a `/teams` |
| 409 | `conflict` | Ya existe, como una herramienta que ya está en favoritos |
| 413 | `payload_too_large` | El cuerpo supera los 64 KB |
| 429 | `rate_limited` | Demasiadas solicitudes. Espera los segundos que indica `Retry-After` |
| 500 | `internal` | Algo falló de nuestro lado |

## Páginas de resultados {#pages-of-results}

Las listas devuelven 20 elementos, salvo que pidas entre 1 y 50 con `limit`. Cuando hay más, `meta.next_cursor` contiene un cursor; devuélvelo como `cursor` con la misma consulta. Cuando es `null`, ya los tienes todos.

```bash
curl "$ZTOOLS_API/history?limit=50" -H "Authorization: Bearer $ZTOOLS_KEY"
curl "$ZTOOLS_API/history?limit=50&cursor=eyJyIjoi…" -H "Authorization: Bearer $ZTOOLS_KEY"
```

Un cursor dura 15 minutos y solo sirve para la consulta que lo creó. Después, vuelve a empezar sin él.

Cada lista tiene un orden fijo, indicado en su recurso más abajo. Algunas listas aceptan un filtro, que se escribe `field.eq=value`.

## Límites de solicitudes {#rate-limits}

- **120 solicitudes por minuto** para cada clave o asistente, para que un bucle descontrolado se detenga pronto.
- **Solicitudes al día** para ti, sumando todas las claves y asistentes: 5,000 en Gratis, 50,000 en ZTools Pro, Growth Pro y Growth Pro Team, 100,000 en Growth Ultimate y Growth Ultimate Team. El día vuelve a empezar a medianoche UTC.

Las respuestas llevan `RateLimit-Limit`, `RateLimit-Remaining` y `RateLimit-Reset` (segundos hasta que se reinicia el más estricto de los dos límites). Un `429` agrega `Retry-After`. Las solicitudes rechazadas también cuentan, así que reintentar en un bucle cerrado hace que se te siga rechazando.

## Eliminar {#removing}

Con una clave que tiene marcada **Eliminar**, un `DELETE` elimina el elemento de inmediato y responde `204`.

Cuando un asistente pide eliminar algo, nada se elimina de inmediato. La API responde `202`:

```json
{
  "data": {
    "status": "pending_confirmation",
    "confirm_url": "https://ztools.zaions.com/developers/confirm/8a41c0d2-7e5b-4f3a-9c18-0b6d2e9f7a35",
    "expires_at": "2026-11-21T09:40:00.000Z"
  }
}
```

Abres el enlace, ves qué contiene y qué se va con ello, y eliges **Eliminar** o **Conservarlo**. La solicitud vence después de 10 minutos y no se elimina nada. Hay más en [Asistentes](./assistants.md#removing-waits-for-your-yes).

## Tus datos de ZTools {#your-ztools-data}

Cada parte se lee con su casilla `:read`, se crea y se cambia con `:write`, y se elimina con `:delete`.

### Favoritos {#favorites}

Herramientas que guardaste con el corazón, en tu propio orden (`sort_order`). El id de un favorito es el id de la herramienta, el que aparece en su dirección de ZTools.

| | |
|---|---|
| Direcciones | `GET /favorites` · `POST /favorites` · `GET`, `PATCH`, `DELETE /favorites/{tool_id}` |
| Campos | `id`, `tool_id`, `sort_order`, `added_at`, `updated_at` |
| Tú envías | `tool_id` (obligatorio), `sort_order` |

```bash
curl -X POST "$ZTOOLS_API/favorites" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"tool_id": "json-formatter"}'

curl -X DELETE "$ZTOOLS_API/favorites/json-formatter" -H "Authorization: Bearer $ZTOOLS_KEY"
```

### Ajustes guardados {#presets}

Ajustes de herramientas que guardaste con un nombre, primero los cambiados más recientemente. `data` contiene la configuración tal como la guarda la herramienta; ZTools lleva la cuenta de `usage_count`. La herramienta de un ajuste guardado se fija al crearlo y no se puede cambiar.

| | |
|---|---|
| Direcciones | `GET /presets` · `POST /presets` · `GET`, `PATCH`, `DELETE /presets/{id}` |
| Filtro | `tool_id.eq` |
| Campos | `id`, `tool_id`, `name`, `description`, `tags`, `data`, `usage_count`, `created_at`, `updated_at` |
| Tú envías | `tool_id`, `name`, `data` (todos obligatorios al crear), `description`, `tags` |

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

Las claves dentro de `data` son propias de cada herramienta y cambian de una a otra. Lee un ajuste que hayas guardado en ZTools para ver su forma antes de escribir uno.

### Historial y etiquetas {#history-and-tags}

Ejecuciones de herramientas que guardaste, primero las más recientes (`ran_at`). `input`, `output` y `options` se fijan cuando se guarda la ejecución. Después solo cambian `note`, `tags`, `is_pinned` e `is_archived`, igual que en la aplicación. Las etiquetas de tu historial son una lista aparte, ordenada por nombre.

| | |
|---|---|
| Direcciones | `GET /history` · `POST /history` · `GET`, `PATCH`, `DELETE /history/{id}` · `GET /history_tags` · `POST /history_tags` · `GET`, `PATCH`, `DELETE /history_tags/{id}` |
| Campos del historial | `id`, `tool_id`, `input`, `output`, `options`, `operation`, `processing_ms`, `note`, `tags`, `is_pinned`, `is_archived`, `ran_at`, `updated_at` |
| Campos de las etiquetas | `id`, `name`, `color`, `created_at`, `updated_at` |
| Tú envías | historial: `tool_id` (obligatorio), y después cualquiera de `input`, `output`, `options`, `operation`, `processing_ms`, `note`, `tags`, `is_pinned`, `is_archived` · etiquetas: `name` (obligatorio), `color` |

```bash
curl -X PATCH "$ZTOOLS_API/history/5c9e0a1b-2d3f-4a5b-8c7d-6e9f0a1b2c3d" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"note": "Invoice export for October", "is_pinned": true}'
```

### Colecciones {#collections}

Herramientas que agrupaste para un tipo de tarea, en tu propio orden. `tool_ids` enumera las herramientas por id.

| | |
|---|---|
| Direcciones | `GET /collections` · `POST /collections` · `GET`, `PATCH`, `DELETE /collections/{id}` |
| Campos | `id`, `name`, `description`, `icon`, `color`, `tool_ids`, `sort_order`, `created_at`, `updated_at` |
| Tú envías | `name` (obligatorio), `description`, `icon`, `color`, `tool_ids`, `sort_order` |

```bash
curl -X POST "$ZTOOLS_API/collections" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Brand colors", "tool_ids": ["color-picker", "contrast-checker"]}'
```

Eliminar una colección elimina solo la agrupación. Las herramientas que contiene se quedan.

### Flujos de trabajo {#workflows}

Cadenas de herramientas que creaste, primero las cambiadas más recientemente. `nodes` contiene los pasos y su configuración; `edges`, cómo el resultado de un paso alimenta al siguiente. ZTools lleva la cuenta de `run_count`. Activar `is_public` permite que cualquiera con el enlace lo abra y lo copie, igual que al compartir en la aplicación. Aquí solo están tus propios flujos de trabajo.

| | |
|---|---|
| Direcciones | `GET /workflows` · `POST /workflows` · `GET`, `PATCH`, `DELETE /workflows/{id}` |
| Campos | `id`, `name`, `description`, `nodes`, `edges`, `is_public`, `author_name`, `run_count`, `created_at`, `updated_at` |
| Tú envías | `name`, `nodes`, `edges` (todos obligatorios al crear), `description`, `is_public`, `author_name` |

```bash
curl -X PATCH "$ZTOOLS_API/workflows/0e4a8b2c-6d1f-4c3e-a5b7-9f8e7d6c5b4a" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Resize, compress, rename"}'
```

### Códigos QR dinámicos y sus escaneos {#dynamic-qr-codes}

Tus códigos QR dinámicos, primero los más recientes. El id de un código es el código del enlace corto que abre su imagen. `destination` es a dónde lleva un escaneo, una dirección `http` o `https`; desactivar `is_active` pausa el código, y entonces un escaneo muestra un aviso. ZTools mantiene `scan_count` y `last_scan_at`.

Los escaneos son de solo lectura, primero los más recientes, y se filtran por código con `code.eq`. Cada uno dice cuándo fue y, de forma aproximada, dónde y con qué dispositivo. ZTools no guarda ninguna dirección IP.

| | |
|---|---|
| Direcciones | `GET /qr_codes` · `POST /qr_codes` · `GET`, `PATCH`, `DELETE /qr_codes/{code}` · `GET /qr_scans` |
| Campos del código | `id`, `label`, `destination`, `is_active`, `scan_count`, `last_scan_at`, `created_at`, `updated_at` |
| Campos del escaneo | `id`, `code`, `scanned_at`, `country`, `region`, `city`, `device`, `os`, `browser`, `referer_host` |
| Tú envías | `destination` (obligatorio), `label`, `is_active` |

Apunta un código impreso a otro lugar:

```bash
curl -X PATCH "$ZTOOLS_API/qr_codes/k7Qp2x" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"destination": "https://example.com/menu-winter"}'
```

Lee sus escaneos más recientes:

```bash
curl "$ZTOOLS_API/qr_scans?code.eq=k7Qp2x&limit=50" -H "Authorization: Bearer $ZTOOLS_KEY"
```

Eliminar un código elimina también sus escaneos, y una copia impresa deja de llevar a la gente a su destino.

### Sitios en seguimiento {#tracked-sites}

Sitios donde cuentas las visitas de bots de IA, primero los más recientes. `site_key` es la clave de tu píxel de visibilidad, creada por ZTools. Los conteos diarios de bots se quedan en la aplicación.

| | |
|---|---|
| Direcciones | `GET /tracked_sites` · `POST /tracked_sites` · `GET`, `PATCH`, `DELETE /tracked_sites/{id}` |
| Campos | `id`, `name`, `url`, `site_key`, `created_at` |
| Tú envías | `name`, `url` (ambos obligatorios) |

```bash
curl -X POST "$ZTOOLS_API/tracked_sites" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Shop", "url": "https://shop.example.com"}'
```

### Preferencias {#preferences}

Un objeto de configuración por cada área: `accessibility`, `i18n`, `appTheme`, `pushNotifications` y `notifications`. El id es el nombre del área. Las preferencias se leen y se cambian, nunca se eliminan.

| | |
|---|---|
| Direcciones | `GET /preferences` · `POST /preferences` · `GET`, `PATCH /preferences/{area}` |
| Campos | `id`, `key`, `value`, `updated_at` |
| Tú envías | `key` y `value` al crear; `value` al cambiar |

```bash
curl "$ZTOOLS_API/preferences/appTheme" -H "Authorization: Bearer $ZTOOLS_KEY"
```

`value` es la configuración del área tal como la guarda la aplicación. Para cambiar una opción, lee el área, cambia esa única clave y devuelve el objeto completo como `value`.

### Notificaciones {#notifications}

Tu bandeja de entrada de ZTools, primero lo más reciente. Puedes leerla, marcar un elemento como leído o no leído y vaciarla. ZTools escribe las notificaciones; la API no puede crear ninguna.

| | |
|---|---|
| Direcciones | `GET /notifications` · `GET`, `PATCH`, `DELETE /notifications/{id}` |
| Campos | `id`, `type`, `title`, `body`, `priority`, `severity`, `action_url`, `action_text`, `source`, `expires_at`, `read_at`, `created_at` |
| Tú envías | `read_at`: una hora la marca como leída, `null` la marca como no leída |

```bash
curl -X PATCH "$ZTOOLS_API/notifications/9a8b7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"read_at": "2026-11-21T09:30:00Z"}'
```

## Compartido, solo lectura {#shared-read-only}

En estos recursos participan otras personas, así que desde fuera de ZTools son de solo lectura, diga lo que diga la clave: un `POST`, `PATCH` o `DELETE` recibe `405`. Todos necesitan la casilla **Leer elementos compartidos y de equipo** (`shared:read`), y cada uno es `GET /<name>` para una página y `GET /<name>/{id}` para un elemento.

| Dirección | Qué contiene | Orden |
|---|---|---|
| `/teams` | Equipos que te pertenecen o de los que formas parte: `name`, `seats`, `is_owner` | nombre |
| `/team_members` | Quién está en cada equipo, por `display_name` y `role`, con `is_you`. Sin correos ni fotos. Filtra con `team_id.eq` | fecha de ingreso |
| `/workspaces` | Los espacios de trabajo de tu panel por `name`, y cuál es el predeterminado. Su diseño no | cambio más reciente |
| `/shared_links` | Resultados de herramientas que compartiste: el id del enlace, la herramienta, el título, la visibilidad, cuántas veces se abrió y cuándo vence. Lo que abre no | más reciente |
| `/shared_documents` | Documentos legales que compartiste con un enlace, con el número de aperturas y exportaciones. El texto del documento no | más reciente |
| `/comments` | Comentarios que escribiste en contenido compartido de herramientas | más reciente |
| `/reviews` | Reseñas que escribiste de herramientas de ZTools, con su calificación y cuántas personas las marcaron como útiles | más reciente |
| `/review_votes` | Reseñas que marcaste como `helpful` o `not-helpful` | más reciente |
| `/product_votes` | Productos que votaste `up` o `down` | más reciente |
| `/blog_posts` | Publicaciones del blog de ZTools: título, extracto, etiquetas y `url`. El artículo en sí está en `url` | más reciente |

```bash
curl "$ZTOOLS_API/team_members?team_id.eq=2b6f9d3e-1a4c-4e7b-8f0a-3c5d7e9f1b2a" \
  -H "Authorization: Bearer $ZTOOLS_KEY"
```

## Tu plan y tu uso {#your-plan-and-use}

Todas las claves y todos los asistentes leen esto, sin ninguna casilla (`account:read`).

| Dirección | Qué contiene |
|---|---|
| `GET /account` | Un solo elemento: tu `plan` según lo determina ZTools, `ztools_pro`, el plan de prueba si lo hay y su fin, los `limits` de tu plan (`null` significa sin límite) y `other_apps`: los cuatro límites de claves, solicitudes al día, direcciones de webhooks y asistentes, con las solicitudes de hoy |
| `GET /usage` | Uso de Growth Suite por mes y por límite, tuyo o de tu equipo, primero el mes más reciente |
| `GET /token` | Qué es la clave de esta solicitud y qué alcances tiene ([ejemplo](./access-keys.md#checking-what-a-key-can-do)) |

```bash
curl "$ZTOOLS_API/account" -H "Authorization: Bearer $ZTOOLS_KEY"
```

Los pagos, la página de pago y los id de facturación nunca están aquí.

## Lo que la API nunca entrega {#what-the-api-never-serves}

Grabaciones de Speak y notas de voz, conversaciones con el asistente de IA, claves de proveedores de Growth Suite, pagos, tu correo electrónico y el inicio de sesión con Google, el inicio de sesión en dos pasos, las propias claves, secretos y conexiones, la administración y las filas privadas de otras personas. Ninguna dirección llega a ellos, marques lo que marques en una clave.
