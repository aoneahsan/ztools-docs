---
id: access-keys
title: "Clés d’accès ZTools"
description: "Créez une clé d’accès pour l’API ZTools, choisissez ce qu’elle peut lire, modifier ou supprimer, puis affichez-la, remplacez-la ou supprimez-la plus tard. Une clé n’atteint que vos propres données ZTools."
sidebar_label: "Clés d’accès"
sidebar_position: 1
topics: [developers, api, access-keys]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# Clés d’accès

**Une clé d’accès permet à un script, à un tableur ou à votre propre application d’utiliser l’[API ZTools](./api.md) en votre nom, avec uniquement ce que vous cochez.** Les clés ressemblent à `zt_pat_…`. Vous les créez dans **Compte**, puis [**Autres applications**](https://ztools.zaions.com/account/other-apps), sous **Clés d’accès**.

## Créer une clé {#making-a-key}

1. Ouvrez **Autres applications** et choisissez **Créer une clé**.
2. Nommez-la d’après l’endroit où elle sert, par exemple « Scans QR vers mon tableur », pour savoir laquelle supprimer plus tard.
3. Cochez ce qu’elle peut faire. Pour chaque partie de vos données ZTools (Favoris, Préréglages, Historique et tags, Collections, Flux de travail, QR codes dynamiques, Sites suivis, Préférences, Notifications), il y a une case **Lire**, une case **Modifier** et une case **Supprimer**. Les préférences ne peuvent pas être supprimées : cette partie n’a donc pas de case Supprimer.
4. Cochez **Lire les éléments d’équipe et partagés** si la clé a besoin de vos équipes, espaces de travail, liens et documents partagés, ou de votre contenu public. Ils sont en lecture seule, quoi que vous cochiez.
5. Choisissez quand elle expire : 30, 90 ou 365 jours, ou **Jamais**.
6. Choisissez **Créer la clé**, puis copiez-la.

Chaque clé peut aussi lire votre formule, ses limites et l’utilisation du jour, sans case à cocher.

**Jamais est réservé à une clé qui lit.** Une clé qui modifie ou supprime expire après 30, 90 ou 365 jours. L’API refuse une clé qui peut modifier sans date de fin.

## Ce qu’atteint chaque case {#what-each-tick-reaches}

| Partie | Ce qu’elle couvre | Les adresses de l’API |
|---|---|---|
| Favoris | Les outils que vous avez enregistrés avec le cœur | `/favorites` |
| Préréglages | Les réglages d’outils que vous avez enregistrés et nommés | `/presets` |
| Historique et tags | Ce que vous avez exécuté, avec vos notes, épingles et tags | `/history`, `/history_tags` |
| Collections | Les outils que vous avez regroupés pour un même type de tâche | `/collections` |
| Flux de travail | Les chaînes d’outils que vous avez construites et leur nombre de lancements | `/workflows` |
| QR codes dynamiques | Vos codes, leur destination et leurs scans | `/qr_codes`, `/qr_scans` (scans en lecture seule) |
| Sites suivis | Les sites où vous comptez les visites des robots d’IA | `/tracked_sites` |
| Préférences | Les réglages de thème, de langue, d’accessibilité et de notifications | `/preferences` |
| Notifications | Votre boîte de réception : la lire, marquer comme lu, la vider | `/notifications` |
| Lire les éléments d’équipe et partagés | Équipes, membres, espaces de travail, liens et documents partagés, commentaires, avis, votes, le blog | [Partagé, en lecture seule](./api.md#shared-read-only) |

Dans l’API, ces cases sont des portées comme `presets:read`, `presets:write` et `presets:delete`, et `shared:read` pour les éléments partagés. Une requête en dehors de ces portées reçoit `403`, avec la portée qu’il lui fallait.

## Afficher une clé à nouveau {#showing-a-key-again}

ZTools affiche la clé une fois, à sa création. Vous pouvez l’afficher de nouveau dans les 10 minutes qui suivent une connexion : choisissez **Afficher la clé** sur sa ligne. Si votre connexion est plus ancienne, la ligne indique **Se reconnecter pour l’afficher**. Reconnectez-vous avec Google (et saisissez le code de votre application d’authentification quand la [connexion en deux étapes](./two-step-sign-in.md) est activée), et vous revenez directement à la même ligne.

Personne dans l’équipe ZTools ne peut voir une clé. L’admin n’affiche que son nom et ses premiers caractères.

## Remplacer une clé {#replacing-a-key}

Choisissez **Remplacer**, puis appuyez encore. ZTools crée une nouvelle clé avec le même nom et les mêmes cases, et l’ancienne continue de fonctionner 24 heures : votre script a donc une journée pour changer. Si l’ancienne clé avait une date de fin, la nouvelle expire 90 jours après le remplacement ; une clé **Jamais** est remplacée par une autre qui n’expire jamais. L’ancienne ligne indique **Remplacée · fonctionne jusqu’à**, suivi de l’heure. Nous vous envoyons un e-mail quand une clé est remplacée.

## Supprimer une clé {#removing-a-key}

Choisissez **Supprimer**, puis appuyez encore. Elle cesse de fonctionner aussitôt. La requête suivante faite avec elle reçoit `401`.

## Vérifier ce qu’une clé peut faire {#checking-what-a-key-can-do}

Demandez à l’API. `GET /token` répond avec le type d’identifiant, l’ID de votre compte et les portées qu’il détient :

```bash
curl https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/token \
  -H "Authorization: Bearer $ZTOOLS_KEY"
```

```json
{
  "data": {
    "kind": "pat",
    "user_id": "6f1c2a7e-0b3d-4c55-9a1e-2f8d7c4b9e10",
    "client_id": null,
    "scopes": ["account:read", "qr_codes:read", "qr_codes:write"]
  }
}
```

Dans Autres applications, chaque ligne indique aussi quand la clé a été créée, quand elle a servi pour la dernière fois et quand elle expire.

## Combien vous pouvez en avoir {#how-many-you-can-have}

Gratuit autorise 5 clés. ZTools Pro, Growth Pro et Growth Pro Team en autorisent 25 ; Growth Ultimate et Growth Ultimate Team en autorisent 50. Une fois à la limite, supprimez une clé ou [voyez les formules plus généreuses](https://ztools.zaions.com/growth/pricing). Toutes les limites sont dans la [vue d’ensemble](./index.md#limits-on-each-plan).

Gardez vos clés hors du code que vous partagez et hors des dépôts publics. Quiconque détient une clé peut faire ce qui est coché pour elle jusqu’à ce que vous la supprimiez.
