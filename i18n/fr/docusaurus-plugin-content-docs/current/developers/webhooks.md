---
id: webhooks
title: "Webhooks ZTools"
description: "Tous les événements de webhook ZTools et leur contenu, comment vérifier une signature Standard Webhooks en Node et en Python, et comment fonctionnent les nouvelles tentatives, la pause et la désactivation."
sidebar_label: "Webhooks"
sidebar_position: 4
topics: [developers, webhooks, standard-webhooks]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# Webhooks

**ZTools envoie un message signé à votre serveur dès que quelque chose change, par exemple un scan de l’un de vos QR codes.** Chaque message est signé selon [Standard Webhooks](https://www.standardwebhooks.com/) : votre serveur peut ainsi prouver qu’il vient de ZTools et n’a pas été modifié en chemin. Vous ajoutez des adresses dans **Compte**, puis [**Autres applications**](https://ztools.zaions.com/account/other-apps), sous **Webhooks**.

Un événement se déclenche à chaque changement, que vous l’ayez fait dans l’application, sur Android, avec une clé d’accès ou par un assistant.

## Ajouter une adresse {#adding-an-address}

1. Choisissez **Ajouter un webhook**.
2. Collez l’adresse sous **Envoyer à cette adresse**.
3. Cochez les événements à envoyer sous **Envoyer ces événements**.
4. Laissez **Inclure ce qui a été écrit** désactivé, sauf si votre serveur a besoin du contenu (voir [ci-dessous](#what-a-delivery-carries)).
5. Choisissez **Ajouter le webhook**, puis copiez le secret de signature. Il commence par `whsec_`.

L’adresse doit être joignable depuis internet :

- `https` uniquement, sur le port 443 ou 8443.
- Ni nom ni mot de passe dans l’adresse. Vérifiez plutôt la signature.
- Ni réseau privé, ni hôte local, ni adresse ZTools. L’adresse est vérifiée quand vous l’ajoutez, puis à chaque envoi, et les redirections ne sont pas suivies.

Nous vous envoyons un e-mail quand une adresse est ajoutée.

## Événements {#events}

| Événement | Quand |
|---|---|
| `favorite.added` | Un outil a été enregistré avec le cœur |
| `favorite.removed` | Un outil a été retiré de vos favoris |
| `preset.created` | Un préréglage a été enregistré |
| `preset.updated` | Un préréglage a été renommé ou modifié |
| `preset.deleted` | Un préréglage a été supprimé |
| `history.saved` | Une exécution d’outil a été enregistrée dans l’historique |
| `history.deleted` | Une entrée de l’historique a été supprimée |
| `collection.created` | Une collection a été créée |
| `collection.updated` | Des outils ont été ajoutés, retirés ou renommés |
| `collection.deleted` | Une collection a été supprimée |
| `workflow.created` | Un flux de travail a été créé |
| `workflow.updated` | Les étapes d’un flux de travail ont changé |
| `workflow.deleted` | Un flux de travail a été supprimé |
| `qr_code.created` | Un code a été créé |
| `qr_code.updated` | Sa destination a changé, ou il a été mis en pause |
| `qr_code.scanned` | Quelqu’un a scanné l’un de vos codes |
| `qr_code.deleted` | Un code a été supprimé |
| `tracked_site.added` | Un site a été ajouté pour compter les robots d’IA |
| `tracked_site.removed` | Un site a été supprimé |
| `notification.created` | Une notification est arrivée dans votre boîte de réception |
| `webhook.test` | Vous avez choisi **Envoyer un événement de test** |

Un événement `.updated` ne se déclenche que lorsque quelque chose que vous avez écrit a changé. Les compteurs tenus par ZTools, comme le nombre d’utilisations d’un préréglage, le nombre de lancements d’un flux de travail ou les scans d’un code, n’en envoient pas.

## Ce que contient un envoi {#what-a-delivery-carries}

Chaque envoi est un `POST` avec un corps JSON : le `type` de l’événement, le `timestamp` où il a eu lieu, et `data`. La signature de cet exemple est une valeur inventée ; une vraie se vérifie avec votre secret.

**Avec « Inclure ce qui a été écrit » désactivé**, `data` ne contient que l’`id` de l’élément, son `name` et `occurred_at`. Rien de ce que vous avez écrit ne quitte ZTools :

```http
POST /hooks/ztools HTTP/1.1
Content-Type: application/json
User-Agent: ZTools-Webhooks/1.0
webhook-id: msg_4f1d2c3b5a6e4d7c8b9a0f1e2d3c4b5a
webhook-timestamp: 1795253405
webhook-signature: v1,K5oZfzN95Z9UVu1EsfQmfVNQhnkZ2pj9o9NDN/H/pI4=

{"type":"qr_code.scanned","timestamp":"2026-11-21T09:30:05.214Z","data":{"id":"scan_5521","name":"k7Qp2x","occurred_at":"2026-11-21T09:30:05.214Z"}}
```

Ce que sont `id` et `name` pour chaque type d’élément :

| Événements | `data.id` | `data.name` |
|---|---|---|
| `favorite.*` | l’ID de l’outil | l’ID de l’outil |
| `preset.*`, `collection.*`, `workflow.*`, `tracked_site.*` | l’ID de l’élément | son nom |
| `history.*` | l’ID de l’exécution | l’ID de l’outil |
| `qr_code.created`, `.updated`, `.deleted` | le code | son libellé |
| `qr_code.scanned` | le scan, sous la forme `scan_<n>` | le code qui a été scanné |
| `notification.created` | l’ID de la notification | son titre |
| `webhook.test` | aucun : `data` vaut `{"message": "Test event"}` | |

**Avec « Inclure ce qui a été écrit » activé**, `data` contient aussi les champs de l’élément, les mêmes que ceux que renvoie [l’API](./api.md#your-ztools-data) : la saisie et le résultat d’une exécution, les notes, les réglages d’un préréglage, la destination d’un QR code, et le reste. Une suppression contient l’élément tel qu’il était juste avant de disparaître.

L’activer demande une nouvelle connexion, avec le code de votre application d’authentification quand la [connexion en deux étapes](./two-step-sign-in.md) est activée, car à partir de là ce que vous écrivez part vers cette adresse. Chaque adresse garde son propre choix ; la ligne indique **Inclut ce qui a été écrit.** ou **ID et noms seulement.**

Le même événement peut arriver plusieurs fois à une adresse, par exemple après un délai dépassé. `webhook-id` reste identique à chaque nouvelle tentative d’un même événement : enregistrez-le et ignorez ceux que vous avez déjà traités.

## Vérifier qu’un envoi vient de ZTools {#checking-a-delivery}

La signature est `v1,` suivi du HMAC-SHA256 en base64 de `<webhook-id>.<webhook-timestamp>.<body>`, avec votre secret comme clé : la partie après `whsec_`, décodée du base64. `webhook-signature` peut en contenir plusieurs, séparées par des espaces, tant que deux secrets signent (voir [Remplacer le secret](#replacing-the-secret)) ; acceptez l’envoi dès que l’une correspond.

Trois règles pour la vérification :

- Utilisez le **corps brut**, octet pour octet. Un JSON analysé puis resérialisé ne correspondra pas.
- Refusez un `webhook-timestamp` qui s’écarte de plus de 5 minutes de votre horloge, pour qu’un ancien envoi ne puisse pas être rejoué.
- Comparez en temps constant.

N’importe quelle [bibliothèque Standard Webhooks](https://github.com/standard-webhooks/standard-webhooks) fait les trois. Sans bibliothèque :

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

Les deux exemples ont été vérifiés avec le signataire qu’utilise ZTools, avec un secret et avec deux.

## Réponse, nouvelles tentatives et désactivation {#answering-retries-and-turning-off}

Répondez par n’importe quel `2xx` dans les 10 secondes, puis faites le travail lent. Toute autre réponse, ou une absence de réponse dans ce délai, est un essai échoué.

ZTools réessaie après 5 secondes, 5 minutes, 30 minutes, 2 heures, 5 heures, 10 heures, puis encore 10 heures : huit essais sur environ 27 heures, toujours avec le même `webhook-id`. Après le dernier, l’envoi s’arrête, et vous pouvez le renvoyer depuis le journal.

- Une réponse `410 Gone` désactive aussitôt l’adresse.
- Une adresse qui échoue sans cesse pendant 5 jours est désactivée.

Dans les deux cas, nous vous envoyons la dernière erreur par e-mail, et la ligne indique **Désactivé après des échecs**. Les événements de cette période ne sont pas envoyés. Corrigez votre serveur, puis choisissez **Réactiver**.

## Gérer une adresse {#managing-an-address}

- **Envoyer un événement de test** envoie tout de suite `webhook.test` à l’adresse.
- **Ce que nous avons envoyé** est le journal des envois : quand, quel événement, ce que votre serveur a répondu, en combien de temps, et de quel essai il s’agissait. Un envoi échoué indique quand il sera retenté ; **Renvoyer** l’envoie une fois de plus.
- **Mettre en pause** arrête les envois jusqu’à ce que vous choisissiez **Reprendre**.
- **Supprimer**, puis appuyez encore : plus rien n’est envoyé.

### Afficher et remplacer le secret {#replacing-the-secret}

**Afficher le secret** fonctionne dans les 10 minutes qui suivent une connexion, comme pour une [clé d’accès](./access-keys.md#showing-a-key-again).

**Remplacer le secret**, puis appuyez encore, en crée un nouveau. Pendant les 24 heures suivantes, les deux secrets signent chaque envoi : `webhook-signature` contient donc deux signatures, et votre serveur a une journée pour changer. Ensuite, seul le nouveau signe.

## Combien vous pouvez en avoir {#how-many-you-can-have}

Gratuit autorise 3 adresses de webhook. ZTools Pro, Growth Pro et Growth Pro Team en autorisent 20 ; Growth Ultimate et Growth Ultimate Team en autorisent 40. Les envois ne comptent pas dans vos requêtes par jour.
