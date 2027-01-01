---
title: "Vérifier une licence"
description: "Comment vérifier une licence en marque blanche ZTools par sa clé ou par son domaine, ce que contient le fichier de licence public, et pourquoi un certificat seul n’est pas une preuve."
sidebar_label: "Vérifier une licence"
sidebar_position: 4
topics: [white-label, verification]
last_update:
  date: 2026-11-13
  author: The ZTools team
---

# Vérifier une licence

Tout le monde peut vérifier une licence ZTools sur la [page de vérification](https://ztools.zaions.com/verify-license). La vérification est faite par notre service de licences, qui lit ses registres au moment où vous posez la question.

## Par clé {#by-key}

Collez la clé qui figure sur le certificat. Elle commence par `ZTOOLS-WL-`. La réponse ne montre que des informations publiques : à qui la licence a été délivrée, ses domaines et ses plateformes, et ses dates. Elle ne montre jamais d’e-mail, de prix ni de clé privée.

## Par domaine {#by-domain}

Saisissez le domaine sur lequel tourne un déploiement. Le service lit le fichier que ce déploiement sert à l’adresse :

```text
https://<domain>/.well-known/ztools-white-label-license.json
```

et vérifie la clé qui y est nommée. Le fichier ressemble à ceci :

```json
{
  "$schema": "ztools-white-label-license",
  "product": "ZTools",
  "publicKey": "ZTOOLS-WL-…",
  "client": "Client name",
  "domain": "tools.example.com",
  "verifyUrl": "https://ztools.zaions.com/verify-license?key=ZTOOLS-WL-…",
  "issuedAt": "2026-11-13"
}
```

Le certificat PDF se trouve à côté, à `/.well-known/ztools-white-label-license.pdf`. Nous ajoutons les deux fichiers lors du déploiement ; l’acheteur n’a pas à le faire.

## Ce que veulent dire les réponses {#what-the-answers-mean}

| Réponse | Signification |
|---|---|
| Active | La clé vient de nous et la licence est en vigueur. |
| En cours de mise en place | Payée ; le déploiement n’est pas encore en ligne. |
| Révoquée | La licence a été utilisée en dehors de ses conditions ou sur un domaine qu’elle ne couvre pas. |
| Autre domaine | Le fichier de ce domaine nomme une licence délivrée pour un autre domaine. |
| Aucun fichier | Le domaine ne sert aucun fichier de licence ZTools. |
| Pas de réponse | Le domaine est injoignable. Vérifiez plutôt par clé. |

Un certificat PDF seul n’est qu’une trace. La preuve, c’est la vérification en direct.
