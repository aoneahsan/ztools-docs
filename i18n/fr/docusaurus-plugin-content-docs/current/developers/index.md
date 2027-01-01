---
id: index
title: "ZTools pour les développeurs"
description: "Accédez à vos favoris, préréglages, historique, collections, flux de travail et QR codes ZTools depuis un script, un assistant ou votre serveur, et voyez ce qu’une application n’atteint jamais."
sidebar_label: "Vue d’ensemble"
sidebar_position: 0
slug: /developers
topics: [developers, api, mcp, webhooks]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# ZTools pour les développeurs

**Vos données ZTools peuvent être lues et modifiées depuis l’extérieur de ZTools, par ce que vous connectez vous-même.** Un script avec une clé d’accès, un assistant comme Claude ou ChatGPT, ou votre propre serveur averti de chaque changement. Tout se configure dans **Compte**, puis [**Autres applications**](https://ztools.zaions.com/account/other-apps), avec toutes les formules, Gratuit compris.

Une clé, un assistant ou un webhook n’a jamais que ce que vous cochez pour lui. Chacun agit en votre nom et ne voit rien que vous ne puissiez voir vous-même dans ZTools.

## Trois façons d’entrer {#three-ways-in}

| Accès | À quoi il sert | À lire |
|---|---|---|
| Clé d’accès et API | Un script, un tableur ou votre propre application liste vos préréglages, enregistre une exécution dans l’historique ou change la destination d’un QR code | [Clés d’accès](./access-keys.md), [L’API](./api.md) |
| Un assistant | Demandez à Claude, ChatGPT, Claude Code ou Cursor de « trouver mes préréglages JSON » ou de « ranger ma collection Design » | [Assistants](./assistants.md) |
| Webhooks | ZTools envoie un message signé à votre serveur dès que quelque chose change, par exemple un scan de l’un de vos QR codes | [Webhooks](./webhooks.md) |

Il n’y a pas de flux de calendrier. Rien dans ZTools n’est un événement daté qui aurait sa place dans un calendrier.

## Ce qu’une application extérieure peut atteindre {#what-an-outside-app-can-reach}

| | Quoi |
|---|---|
| **Lire et modifier** | Vos favoris, préréglages, historique d’outils et ses tags, collections, flux de travail, QR codes dynamiques, sites suivis, préférences et notifications. Les scans de vos QR codes sont en lecture seule. Les préférences peuvent être modifiées, mais jamais supprimées. |
| **Lecture seule** | Vos équipes et leurs membres, les espaces de travail du tableau de bord, les liens et documents que vous avez partagés, et le contenu public : vos commentaires, avis et votes, et le blog ZTools publié. D’autres personnes y sont liées : seul ZTools lui-même peut donc les modifier. |
| **Toujours, en lecture seule** | Votre formule, ses limites et l’utilisation du jour. Chaque clé et chaque assistant peut les lire, quoi que vous cochiez. |
| **Jamais** | Tout ce qui figure dans la liste ci-dessous. |

La suppression a sa propre case pour chaque partie, décochée tant que vous ne la cochez pas. Un assistant ne supprime jamais rien en une seule étape : il demande, et rien ne disparaît tant que vous n’avez pas dit oui dans ZTools.

### Ce qu’une application extérieure n’atteint jamais {#what-an-outside-app-can-never-reach}

- Votre formule, vos paiements et le règlement. Elle peut lire quelle formule vous avez ; elle ne peut pas en changer.
- Votre adresse e-mail et la connexion Google.
- La connexion en deux étapes, les codes de secours et les navigateurs mémorisés.
- Les clés d’accès, les secrets de webhook et les assistants connectés eux-mêmes.
- Les clés de fournisseur Growth Suite que vous avez enregistrées. Elles restent scellées par votre phrase secrète.
- Les enregistrements Speak et les conversations avec l’assistant IA. Ils ne quittent jamais ZTools.
- Tout ce qui est dans l’admin, et les lignes privées des autres.

## Les adresses {#the-addresses}

| | Adresse |
|---|---|
| Base de l’API | `https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1` |
| Document OpenAPI | [`/openapi.json`](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.json) et [`/openapi.md`](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.md) sous la base de l’API, sans clé |
| Serveur MCP, pour les assistants | `https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp` |

Le document OpenAPI est produit à partir de la même liste de champs que celle que sert l’API : il ne décrit donc jamais un champ que l’API ne renvoie pas.

## Les limites de chaque formule {#limits-on-each-plan}

| Formule | Clés d’accès | Requêtes par jour | Adresses de webhook | Assistants connectés |
|---|---:|---:|---:|---:|
| Gratuit | 5 | 5,000 | 3 | 3 |
| ZTools Pro, Growth Pro et Growth Pro Team | 25 | 50,000 | 20 | 10 |
| Growth Ultimate et Growth Ultimate Team | 50 | 100,000 | 40 | 25 |

Une personne qui a deux formules obtient le nombre le plus élevé. Les requêtes de toutes vos clés et de tous vos assistants sont comptées ensemble, et le décompte repart à minuit UTC. **Utilisation de votre formule**, dans Autres applications, affiche le décompte du jour. Les formules sont sur la [page des formules](https://ztools.zaions.com/growth/pricing).

## Clés et secrets restent masqués jusqu’à votre prochaine connexion {#keys-and-secrets-stay-hidden}

Une clé ou un secret de webhook s’affiche à sa création, puis seulement dans les 10 minutes qui suivent une nouvelle connexion. Quand la [connexion en deux étapes](./two-step-sign-in.md) est activée, cette connexion comprend le code de votre application d’authentification. Si votre connexion est plus ancienne, tout le reste d’Autres applications fonctionne encore, et ZTools vous demande de vous reconnecter avant d’afficher quoi que ce soit de secret.

Chaque clé créée, chaque assistant connecté et chaque webhook ajouté vous vaut un e-mail : un changement que vous n’avez pas fait ne passe donc pas inaperçu.

## Dans cette section {#in-this-section}

- [Clés d’accès](./access-keys.md) : en créer, en afficher, en remplacer et en supprimer une.
- [L’API](./api.md) : authentifier les requêtes, les erreurs, les pages de résultats, et chaque ressource avec un exemple.
- [Assistants](./assistants.md) : Claude, ChatGPT, Claude Code et Cursor, étape par étape.
- [Webhooks](./webhooks.md) : chaque événement, ce que contient un envoi et comment vérifier sa signature.
- [Connexion en deux étapes](./two-step-sign-in.md) : le code de votre téléphone, les codes de secours et les navigateurs mémorisés.
- [Historique des versions pour les développeurs](./changelog.md) : ce qui a changé ici, du plus récent au plus ancien.

Les questions sur l’API passent par [ztools.zaions.com/contact](https://ztools.zaions.com/contact).
