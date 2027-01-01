---
id: webhooks
title: "Webhooks do ZTools"
description: "Cada evento de webhook do ZTools e seus dados, como conferir uma assinatura Standard Webhooks em Node e Python e como funcionam tentativas, pausa e desligamento."
sidebar_label: "Webhooks"
sidebar_position: 4
topics: [developers, webhooks, standard-webhooks]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# Webhooks

**O ZTools envia uma mensagem assinada ao seu servidor no momento em que algo muda, como uma leitura de um dos seus QR Codes.** Cada uma é assinada com [Standard Webhooks](https://www.standardwebhooks.com/), então o seu servidor pode provar que ela veio do ZTools e não foi alterada no caminho. Você adiciona endereços em **Conta**, depois [**Outros aplicativos**](https://ztools.zaions.com/account/other-apps), em **Webhooks**.

Um evento dispara a cada mudança, seja ela feita no aplicativo, no Android, com uma chave de acesso ou por um assistente.

## Adicionar um endereço {#adding-an-address}

1. Escolha **Adicionar um webhook**.
2. Cole o endereço em **Enviar para este endereço**.
3. Marque os eventos em **Enviar estes eventos**.
4. Deixe **Incluir o que foi escrito** desligado, a menos que o seu servidor precise do conteúdo (veja [abaixo](#what-a-delivery-carries)).
5. Escolha **Adicionar o webhook** e copie o segredo de assinatura. Ele começa com `whsec_`.

O endereço precisa ser acessível pela internet:

- Só `https`, na porta 443 ou 8443.
- Sem nome nem senha no endereço. Em vez disso, confira a assinatura.
- Nenhuma rede privada, host local ou endereço do ZTools. O endereço é verificado quando você o adiciona e de novo a cada entrega, e os redirecionamentos não são seguidos.

Enviamos um e-mail quando um endereço é adicionado.

## Eventos {#events}

| Evento | Quando |
|---|---|
| `favorite.added` | Uma ferramenta foi salva com o coração |
| `favorite.removed` | Uma ferramenta saiu dos seus favoritos |
| `preset.created` | Uma predefinição foi salva |
| `preset.updated` | Uma predefinição foi renomeada ou alterada |
| `preset.deleted` | Uma predefinição foi removida |
| `history.saved` | Uma execução de ferramenta foi salva no histórico |
| `history.deleted` | Um item do histórico foi removido |
| `collection.created` | Uma coleção foi criada |
| `collection.updated` | Ferramentas foram adicionadas, removidas ou renomeadas |
| `collection.deleted` | Uma coleção foi removida |
| `workflow.created` | Um fluxo de trabalho foi montado |
| `workflow.updated` | As etapas de um fluxo de trabalho mudaram |
| `workflow.deleted` | Um fluxo de trabalho foi removido |
| `qr_code.created` | Um código foi criado |
| `qr_code.updated` | O destino dele mudou, ou ele foi pausado |
| `qr_code.scanned` | Alguém leu um dos seus códigos |
| `qr_code.deleted` | Um código foi removido |
| `tracked_site.added` | Um site foi adicionado para contar robôs de IA |
| `tracked_site.removed` | Um site foi removido |
| `notification.created` | Uma notificação chegou à sua caixa de entrada |
| `webhook.test` | Você escolheu **Enviar um evento de teste** |

Um evento `.updated` só dispara quando muda algo que você escreveu. Os contadores do próprio ZTools, como o número de usos de uma predefinição, de execuções de um fluxo de trabalho ou de leituras de um código, não enviam nenhum.

## O que uma entrega leva {#what-a-delivery-carries}

Cada entrega é um `POST` com um corpo JSON: o `type` do evento, o `timestamp` em que aconteceu e `data`. A assinatura deste exemplo é um valor inventado; uma real confere com o seu segredo.

**Com “Incluir o que foi escrito” desligado**, `data` traz só o `id` do item, o `name` dele e `occurred_at`. Nada do que você escreveu sai do ZTools:

```http
POST /hooks/ztools HTTP/1.1
Content-Type: application/json
User-Agent: ZTools-Webhooks/1.0
webhook-id: msg_4f1d2c3b5a6e4d7c8b9a0f1e2d3c4b5a
webhook-timestamp: 1795253405
webhook-signature: v1,K5oZfzN95Z9UVu1EsfQmfVNQhnkZ2pj9o9NDN/H/pI4=

{"type":"qr_code.scanned","timestamp":"2026-11-21T09:30:05.214Z","data":{"id":"scan_5521","name":"k7Qp2x","occurred_at":"2026-11-21T09:30:05.214Z"}}
```

O que são `id` e `name`, para cada tipo de item:

| Eventos | `data.id` | `data.name` |
|---|---|---|
| `favorite.*` | o ID da ferramenta | o ID da ferramenta |
| `preset.*`, `collection.*`, `workflow.*`, `tracked_site.*` | o ID do item | o nome dele |
| `history.*` | o ID da execução | o ID da ferramenta |
| `qr_code.created`, `.updated`, `.deleted` | o código | o rótulo dele |
| `qr_code.scanned` | a leitura, como `scan_<n>` | o código que foi lido |
| `notification.created` | o ID da notificação | o título dela |
| `webhook.test` | nenhum: `data` é `{"message": "Test event"}` | |

**Com “Incluir o que foi escrito” ligado**, `data` também leva os campos do item, os mesmos que [a API](./api.md#your-ztools-data) devolve: a entrada e a saída de uma execução, notas, as configurações de uma predefinição, para onde um QR Code aponta e o resto. Uma remoção leva o item como ele estava logo antes de sair.

Ligar essa opção exige um novo login, com o código do seu aplicativo autenticador quando o [login em duas etapas](./two-step-sign-in.md) está ativado, porque a partir daí o que você escreve sai para aquele endereço. Cada endereço guarda a própria escolha; a linha diz **Inclui o que foi escrito.** ou **Só IDs e nomes.**

O mesmo evento pode chegar a um endereço mais de uma vez, por exemplo depois de um tempo esgotado. `webhook-id` é igual em todas as tentativas de um evento, então guarde-o e pule um que você já tratou.

## Conferir que uma entrega veio do ZTools {#checking-a-delivery}

A assinatura é `v1,` mais o HMAC-SHA256 em base64 de `<webhook-id>.<webhook-timestamp>.<body>`, com o seu segredo como chave: a parte depois de `whsec_`, decodificada de base64. `webhook-signature` pode trazer mais de uma, separadas por espaços, enquanto dois segredos assinam (veja [Substituir o segredo](#replacing-the-secret)); aceite a entrega quando qualquer uma corresponder.

Três regras para a conferência:

- Use o **corpo bruto**, byte por byte. Um JSON analisado e serializado de novo não vai corresponder.
- Recuse um `webhook-timestamp` com mais de 5 minutos de diferença do seu relógio, para que uma entrega antiga não possa ser repetida.
- Compare em tempo constante.

Qualquer [biblioteca Standard Webhooks](https://github.com/standard-webhooks/standard-webhooks) faz as três coisas. Sem uma:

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

Os dois exemplos foram conferidos com o assinador que o ZTools usa, com um segredo e com dois.

## Respostas, novas tentativas e desligamento {#answering-retries-and-turning-off}

Responda com qualquer `2xx` em até 10 segundos e só depois faça o trabalho demorado. Qualquer outra coisa, ou nenhuma resposta a tempo, é uma tentativa que falhou.

O ZTools tenta de novo depois de 5 segundos, 5 minutos, 30 minutos, 2 horas, 5 horas, 10 horas e mais 10 horas: oito tentativas em cerca de 27 horas, sempre com o mesmo `webhook-id`. Depois da última, a entrega para, e você pode enviá-la de novo pelo registro.

- Uma resposta `410 Gone` desliga o endereço na hora.
- Um endereço que continua falhando por 5 dias é desligado.

Nos dois casos, enviamos o último erro por e-mail, e a linha diz **Desligado após falhas**. Os eventos desse período não são enviados. Corrija o seu servidor e escolha **Ligar de novo**.

## Gerenciar um endereço {#managing-an-address}

- **Enviar um evento de teste** envia `webhook.test` ao endereço na hora.
- **O que enviamos** é o registro de entregas: quando, qual evento, como o seu servidor respondeu, quanto demorou e qual foi a tentativa. Uma que falhou diz quando tenta de novo; **Enviar de novo** envia mais uma vez.
- **Pausar** interrompe os envios até você escolher **Retomar**.
- Escolha **Remover** e pressione de novo: nada mais é enviado.

### Mostrar e substituir o segredo {#replacing-the-secret}

**Mostrar o segredo** funciona até 10 minutos depois de entrar, como uma [chave de acesso](./access-keys.md#showing-a-key-again).

**Substituir o segredo**, pressionado de novo, cria um novo. Nas 24 horas seguintes, os dois segredos assinam cada entrega, então `webhook-signature` leva duas assinaturas e o seu servidor tem um dia para trocar. Depois, só o novo assina.

## Quantas você pode ter {#how-many-you-can-have}

O Grátis permite 3 endereços de webhook. ZTools Pro, Growth Pro e Growth Pro Team permitem 20; Growth Ultimate e Growth Ultimate Team permitem 40. As entregas não contam nas suas solicitações por dia.
