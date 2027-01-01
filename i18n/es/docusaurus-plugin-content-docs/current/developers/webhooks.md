---
id: webhooks
title: "Webhooks de ZTools"
description: "Todos los eventos de webhook de ZTools y su contenido, cómo comprobar una firma de Standard Webhooks en Node y Python, y cómo funcionan los reintentos, la pausa y la desactivación."
sidebar_label: "Webhooks"
sidebar_position: 4
topics: [developers, webhooks, standard-webhooks]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# Webhooks

**ZTools envía un mensaje firmado a tu servidor en cuanto algo cambia, como un escaneo de uno de tus códigos QR.** Cada uno se firma con [Standard Webhooks](https://www.standardwebhooks.com/), así que tu servidor puede demostrar que vino de ZTools y que no cambió en el camino. Las direcciones se agregan en **Cuenta**, luego [**Otras aplicaciones**](https://ztools.zaions.com/account/other-apps), en **Webhooks**.

Un evento se dispara con cada cambio, lo hayas hecho en la aplicación, en Android, con una clave de acceso o a través de un asistente.

## Agregar una dirección {#adding-an-address}

1. Elige **Agregar un webhook**.
2. Pega la dirección en **Enviar a esta dirección**.
3. Marca los eventos que quieres enviar en **Enviar estos eventos**.
4. Deja **Incluir lo que se escribió** desactivado, salvo que tu servidor necesite el contenido (consulta [más abajo](#what-a-delivery-carries)).
5. Elige **Agregar el webhook** y copia el secreto de firma. Empieza con `whsec_`.

La dirección tiene que ser accesible desde internet:

- Solo `https`, en el puerto 443 u 8443.
- Sin nombre ni contraseña en la dirección. En su lugar, comprueba la firma.
- Sin redes privadas, hosts locales ni direcciones de ZTools. La dirección se comprueba cuando la agregas y otra vez en cada entrega, y no se siguen las redirecciones.

Te enviamos un correo cuando se agrega una dirección.

## Eventos {#events}

| Evento | Cuándo |
|---|---|
| `favorite.added` | Se guardó una herramienta con el corazón |
| `favorite.removed` | Una herramienta salió de tus favoritos |
| `preset.created` | Se creó un ajuste guardado |
| `preset.updated` | Un ajuste guardado cambió de nombre o de contenido |
| `preset.deleted` | Se eliminó un ajuste guardado |
| `history.saved` | Se guardó una ejecución en el historial |
| `history.deleted` | Se eliminó una entrada del historial |
| `collection.created` | Se creó una colección |
| `collection.updated` | Se agregaron, quitaron o renombraron herramientas |
| `collection.deleted` | Se eliminó una colección |
| `workflow.created` | Se creó un flujo de trabajo |
| `workflow.updated` | Cambiaron los pasos de un flujo de trabajo |
| `workflow.deleted` | Se eliminó un flujo de trabajo |
| `qr_code.created` | Se creó un código |
| `qr_code.updated` | Cambió su destino o se puso en pausa |
| `qr_code.scanned` | Alguien escaneó uno de tus códigos |
| `qr_code.deleted` | Se eliminó un código |
| `tracked_site.added` | Se agregó un sitio para contar bots de IA |
| `tracked_site.removed` | Se eliminó un sitio |
| `notification.created` | Llegó una notificación a tu bandeja de entrada |
| `webhook.test` | Elegiste **Enviar un evento de prueba** |

Un evento `.updated` se dispara solo cuando cambia algo que tú escribiste. Los contadores propios de ZTools, como las veces que se usó un ajuste guardado, las ejecuciones de un flujo de trabajo o los escaneos de un código, no envían ninguno.

## Qué lleva una entrega {#what-a-delivery-carries}

Cada entrega es un `POST` con un cuerpo JSON: el `type` del evento, el `timestamp` en que ocurrió y `data`. La firma de este ejemplo es un valor inventado; una real se comprueba con tu secreto.

**Con “Incluir lo que se escribió” desactivado**, `data` contiene solo el `id` del elemento, su `name` y `occurred_at`. Nada de lo que escribiste sale de ZTools:

```http
POST /hooks/ztools HTTP/1.1
Content-Type: application/json
User-Agent: ZTools-Webhooks/1.0
webhook-id: msg_4f1d2c3b5a6e4d7c8b9a0f1e2d3c4b5a
webhook-timestamp: 1795253405
webhook-signature: v1,K5oZfzN95Z9UVu1EsfQmfVNQhnkZ2pj9o9NDN/H/pI4=

{"type":"qr_code.scanned","timestamp":"2026-11-21T09:30:05.214Z","data":{"id":"scan_5521","name":"k7Qp2x","occurred_at":"2026-11-21T09:30:05.214Z"}}
```

Qué son `id` y `name` en cada tipo de elemento:

| Eventos | `data.id` | `data.name` |
|---|---|---|
| `favorite.*` | el id de la herramienta | el id de la herramienta |
| `preset.*`, `collection.*`, `workflow.*`, `tracked_site.*` | el id del elemento | su nombre |
| `history.*` | el id de la ejecución | el id de la herramienta |
| `qr_code.created`, `.updated`, `.deleted` | el código | su etiqueta |
| `qr_code.scanned` | el escaneo, como `scan_<n>` | el código que se escaneó |
| `notification.created` | el id de la notificación | su título |
| `webhook.test` | ninguno: `data` es `{"message": "Test event"}` | |

**Con “Incluir lo que se escribió” activado**, `data` también lleva los campos del elemento, los mismos que devuelve [la API](./api.md#your-ztools-data): la entrada y el resultado de una ejecución, las notas, la configuración de un ajuste guardado, a dónde apunta un código QR y lo demás. Una eliminación lleva el elemento tal como estaba justo antes de irse.

Para activarlo hace falta un inicio de sesión reciente, con el código de tu aplicación de autenticación si el [inicio de sesión en dos pasos](./two-step-sign-in.md) está activado, porque desde ese momento lo que escribes sale hacia esa dirección. Cada dirección conserva su propia elección; la fila dice **Incluye lo que se escribió.** o **Solo ID y nombres.**

El mismo evento puede llegar a una dirección más de una vez, por ejemplo después de agotarse el tiempo de espera. `webhook-id` es el mismo en todos los reintentos de un evento, así que guárdalo y omite los que ya procesaste.

## Comprobar que una entrega vino de ZTools {#checking-a-delivery}

La firma es `v1,` y el HMAC-SHA256 en base64 de `<webhook-id>.<webhook-timestamp>.<body>`, con tu secreto como clave: la parte que sigue a `whsec_`, decodificada de base64. `webhook-signature` puede contener más de una, separadas por espacios, mientras firman dos secretos (consulta [Reemplazar el secreto](#replacing-the-secret)); acepta la entrega cuando cualquiera coincida.

Tres reglas para la comprobación:

- Usa el **cuerpo sin procesar**, byte por byte. Un JSON interpretado y vuelto a serializar no coincidirá.
- Rechaza un `webhook-timestamp` a más de 5 minutos de tu reloj, para que no se pueda repetir una entrega vieja.
- Compara en tiempo constante.

Cualquier [biblioteca de Standard Webhooks](https://github.com/standard-webhooks/standard-webhooks) hace las tres cosas. Sin una:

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

Los dos ejemplos se comprobaron con el mismo firmador que usa ZTools, con un secreto y con dos.

## Responder, reintentos y desactivación {#answering-retries-and-turning-off}

Responde con cualquier `2xx` en menos de 10 segundos y haz después el trabajo lento. Cualquier otra respuesta, o ninguna a tiempo, es un intento fallido.

ZTools vuelve a intentarlo después de 5 segundos, 5 minutos, 30 minutos, 2 horas, 5 horas, 10 horas y otras 10 horas: ocho intentos en unas 27 horas, siempre con el mismo `webhook-id`. Después del último, la entrega se detiene, y puedes enviarla de nuevo desde el registro.

- Una respuesta `410 Gone` desactiva la dirección de inmediato.
- Una dirección que sigue fallando durante 5 días se desactiva.

En ambos casos te enviamos por correo el último error, y la fila dice **Desactivado por fallos**. Los eventos desde ese momento no se envían. Corrige tu servidor y elige **Volver a activar**.

## Administrar una dirección {#managing-an-address}

- **Enviar un evento de prueba** envía `webhook.test` a la dirección en ese momento.
- **Lo que enviamos** es el registro de entregas: cuándo, qué evento, cómo respondió tu servidor, cuánto tardó y qué intento fue. Una entrega fallida dice cuándo se vuelve a intentar; **Enviar de nuevo** la envía una vez más.
- **Pausar** detiene los envíos hasta que elijas **Reanudar**.
- Elige **Eliminar** y pulsa otra vez, y no se envía nada más.

### Mostrar y reemplazar el secreto {#replacing-the-secret}

**Mostrar el secreto** funciona durante los 10 minutos siguientes a iniciar sesión, igual que con una [clave de acceso](./access-keys.md#showing-a-key-again).

Elige **Reemplazar el secreto** y pulsa otra vez para crear uno nuevo. Durante las siguientes 24 horas los dos secretos firman cada entrega, así que `webhook-signature` lleva dos firmas y tu servidor tiene un día para cambiar. Después solo firma el nuevo.

## Cuántas puedes tener {#how-many-you-can-have}

Gratis permite 3 direcciones de webhooks. ZTools Pro, Growth Pro y Growth Pro Team permiten 20; Growth Ultimate y Growth Ultimate Team permiten 40. Las entregas no cuentan para tus solicitudes al día.
