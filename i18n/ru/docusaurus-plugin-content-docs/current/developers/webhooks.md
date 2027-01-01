---
id: webhooks
title: "Вебхуки ZTools"
description: "Все события вебхуков ZTools и их содержимое, как проверить подпись Standard Webhooks в Node и Python и как работают повторы, пауза и выключение."
sidebar_label: "Вебхуки"
sidebar_position: 4
topics: [developers, webhooks, standard-webhooks]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# Вебхуки

**ZTools отправляет подписанное сообщение на ваш сервер, как только что-то меняется, например кто-то отсканировал ваш QR-код.** Каждое подписано по [Standard Webhooks](https://www.standardwebhooks.com/), поэтому ваш сервер может убедиться, что оно пришло от ZTools и не изменилось в пути. Адреса добавляются в разделе **Аккаунт**, затем [**Другие приложения**](https://ztools.zaions.com/account/other-apps), в блоке **Вебхуки**.

Событие приходит при каждом изменении, где бы вы его ни сделали: в приложении, на Android, с ключом доступа или через помощника.

## Как добавить адрес {#adding-an-address}

1. Нажмите **Добавить вебхук**.
2. Вставьте адрес в поле **Отправлять на адрес**.
3. Отметьте нужные события в списке **Отправлять эти события**.
4. Оставьте **Включать содержимое** выключенным, если содержимое вашему серверу не нужно (см. [ниже](#what-a-delivery-carries)).
5. Нажмите **Добавить вебхук** и скопируйте секрет для подписи. Он начинается с `whsec_`.

Адрес должен быть доступен из интернета:

- Только `https`, порт 443 или 8443.
- Без имени и пароля в адресе. Вместо этого проверяйте подпись.
- Не частная сеть, не локальный хост и не адрес ZTools. Адрес проверяется при добавлении и снова при каждой доставке, а переходы по перенаправлениям не выполняются.

О добавлении адреса мы сообщаем по email.

## События {#events}

| Событие | Когда |
|---|---|
| `favorite.added` | Инструмент отмечен сердечком |
| `favorite.removed` | Инструмент убран из избранного |
| `preset.created` | Пресет сохранён |
| `preset.updated` | Пресет переименован или изменён |
| `preset.deleted` | Пресет удалён |
| `history.saved` | Запуск инструмента сохранён в истории |
| `history.deleted` | Запись истории удалена |
| `collection.created` | Подборка создана |
| `collection.updated` | Инструменты добавлены, удалены или переименованы |
| `collection.deleted` | Подборка удалена |
| `workflow.created` | Рабочий процесс собран |
| `workflow.updated` | Изменены шаги рабочего процесса |
| `workflow.deleted` | Рабочий процесс удалён |
| `qr_code.created` | Код создан |
| `qr_code.updated` | Изменён адрес кода, или код поставлен на паузу |
| `qr_code.scanned` | Кто-то отсканировал ваш код |
| `qr_code.deleted` | Код удалён |
| `tracked_site.added` | Добавлен сайт для подсчёта ИИ-роботов |
| `tracked_site.removed` | Сайт удалён |
| `notification.created` | Во входящие пришло уведомление |
| `webhook.test` | Вы нажали **Отправить тестовое событие** |

Событие `.updated` приходит, только когда изменилось то, что написали вы. Счётчики самого ZTools, например число использований пресета, запусков рабочего процесса или сканов кода, его не вызывают.

## Что есть в доставке {#what-a-delivery-carries}

Каждая доставка — это `POST` с телом JSON: `type` события, `timestamp`, когда оно произошло, и `data`. Подпись в этом примере выдумана; настоящая проверяется вашим секретом.

**Если «Включать содержимое» выключено**, в `data` есть только `id` записи, её `name` и `occurred_at`. Ничто из написанного вами не покидает ZTools:

```http
POST /hooks/ztools HTTP/1.1
Content-Type: application/json
User-Agent: ZTools-Webhooks/1.0
webhook-id: msg_4f1d2c3b5a6e4d7c8b9a0f1e2d3c4b5a
webhook-timestamp: 1795253405
webhook-signature: v1,K5oZfzN95Z9UVu1EsfQmfVNQhnkZ2pj9o9NDN/H/pI4=

{"type":"qr_code.scanned","timestamp":"2026-11-21T09:30:05.214Z","data":{"id":"scan_5521","name":"k7Qp2x","occurred_at":"2026-11-21T09:30:05.214Z"}}
```

Что такое `id` и `name` для каждого вида записи:

| События | `data.id` | `data.name` |
|---|---|---|
| `favorite.*` | id инструмента | id инструмента |
| `preset.*`, `collection.*`, `workflow.*`, `tracked_site.*` | id записи | её название |
| `history.*` | id запуска | id инструмента |
| `qr_code.created`, `.updated`, `.deleted` | код | его подпись |
| `qr_code.scanned` | скан, в виде `scan_<n>` | код, который отсканировали |
| `notification.created` | id уведомления | его заголовок |
| `webhook.test` | нет: `data` — это `{"message": "Test event"}` | |

**Если «Включать содержимое» включено**, в `data` есть и поля записи, те же, что возвращает [API](./api.md#your-ztools-data): исходные данные и результат запуска, заметки, настройки пресета, адрес, куда ведёт QR-код, и остальное. При удалении запись приходит такой, какой была прямо перед ним.

Чтобы это включить, нужен новый вход, а если включён [двухэтапный вход](./two-step-sign-in.md) — и код из приложения для кодов: с этого момента написанное вами уходит на этот адрес. У каждого адреса свой выбор; в строке стоит **Содержимое включено.** или **Только id и названия.**

Одно и то же событие может прийти на адрес больше одного раза, например после тайм-аута. `webhook-id` одинаков во всех повторах одного события, поэтому сохраняйте его и пропускайте те, что уже обработали.

## Как проверить, что доставка пришла от ZTools {#checking-a-delivery}

Подпись — это `v1,` и HMAC-SHA256 в base64 от `<webhook-id>.<webhook-timestamp>.<body>` с вашим секретом в качестве ключа: берётся часть после `whsec_`, декодированная из base64. Пока подписывают два секрета, в `webhook-signature` может быть несколько подписей через пробел (см. [Как заменить секрет](#replacing-the-secret)); принимайте доставку, если совпала любая.

Три правила проверки:

- Берите **необработанное тело запроса**, байт в байт. Разобранный и собранный заново JSON не совпадёт.
- Отклоняйте `webhook-timestamp`, который расходится с вашими часами больше чем на 5 минут, чтобы старую доставку нельзя было повторить.
- Сравнивайте за постоянное время.

Любая [библиотека Standard Webhooks](https://github.com/standard-webhooks/standard-webhooks) делает всё это сама. Без неё:

### Пример для Node {#node}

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

Оба примера проверены на той же подписи, которую использует ZTools, с одним секретом и с двумя.

## Ответ, повторы и выключение {#answering-retries-and-turning-off}

Ответьте любым `2xx` в течение 10 секунд, а долгую работу делайте потом. Любой другой ответ или его отсутствие в срок — неудачная попытка.

ZTools повторяет через 5 секунд, 5 минут, 30 минут, 2 часа, 5 часов, 10 часов и ещё раз через 10 часов: восемь попыток примерно за 27 часов, всегда с тем же `webhook-id`. После последней доставка прекращается, и отправить её снова можно из журнала.

- Ответ `410 Gone` сразу выключает адрес.
- Адрес, который не отвечает как надо 5 дней подряд, выключается.

В обоих случаях последнюю ошибку мы отправляем вам по email, а в строке появляется **Выключен после ошибок**. События за это время не отправляются. Исправьте сервер и нажмите **Включить снова**.

## Как управлять адресом {#managing-an-address}

- **Отправить тестовое событие** сразу отправляет `webhook.test` на адрес.
- **Что мы отправили** — журнал доставок: когда, какое событие, как ответил ваш сервер, сколько это заняло и какая это была попытка. У неудачной указано время повтора; **Отправить снова** отправляет ещё один раз.
- **Пауза** останавливает отправку, пока вы не нажмёте **Возобновить**.
- Нажмите **Удалить**, затем ещё раз, и отправка прекратится.

### Как увидеть и заменить секрет {#replacing-the-secret}

**Показать секрет** работает в течение 10 минут после входа, как и у [ключа доступа](./access-keys.md#showing-a-key-again).

Нажмите **Заменить секрет**, затем ещё раз, и появится новый. Следующие 24 часа каждую доставку подписывают оба секрета, поэтому в `webhook-signature` две подписи и у вашего сервера есть день на замену. Потом подписывает только новый.

## Сколько ключей можно иметь {#how-many-you-can-have}

На бесплатном тарифе — 3 адреса вебхуков. На ZTools Pro, Growth Pro и Growth Pro Team — 20, на Growth Ultimate и Growth Ultimate Team — 40. Доставки не входят в ваши запросы в день.
