---
id: api
title: "L’API ZTools"
description: "L’API REST de ZTools : URL de base, en-tête Authorization, enveloppe de réponse, erreurs, pages par curseur, limites de débit, et chaque ressource avec un exemple curl."
sidebar_label: "L’API"
sidebar_position: 2
topics: [developers, api, rest, openapi]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# L’API ZTools

**L’API ZTools est une API REST en JSON sur vos propres données ZTools.** Chaque requête porte une [clé d’accès](./access-keys.md) et part vers une seule URL de base :

```text
https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1
```

La description lisible par une machine est le [document OpenAPI](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.json) (aussi en [Markdown](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.md)). Elle ne demande pas de clé et est produite à partir de la même liste de champs que celle que sert l’API. Les exemples ci-dessous définissent d’abord deux variables shell :

```bash
export ZTOOLS_API="https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1"
export ZTOOLS_KEY="zt_pat_…"   # from Account → Other apps
```

## Authentifier les requêtes {#signing-requests}

Envoyez la clé comme jeton bearer :

```bash
curl "$ZTOOLS_API/presets" -H "Authorization: Bearer $ZTOOLS_KEY"
```

Une requête agit en votre nom. Elle voit exactement les lignes que vous voyez dans ZTools, et seulement dans les parties cochées pour la clé. L’API accepte aussi le jeton de connexion d’une application que vous avez connectée ; les assistants, eux, passent en général par [MCP](./assistants.md).

Les corps sont en JSON avec `Content-Type: application/json`, jusqu’à 64 Ko. Un champ que la ressource ne liste pas est refusé, jamais ignoré.

## Ce qui revient {#what-comes-back}

Un élément seul revient dans `data` :

```json
{ "data": { "id": "3d0c7f52-9b1e-4f0a-8c6d-51a2e7b04f19", "name": "Brand colors", "tool_ids": ["color-picker", "contrast-checker"] } }
```

Une liste revient sous forme de page, avec `meta` :

```json
{ "data": [ { "id": "…" }, { "id": "…" } ], "meta": { "next_cursor": "eyJyIjoi…", "limit": 20 } }
```

Une création répond `201` avec le nouvel élément. Une suppression répond `204` sans corps, ou `202` quand c’est un assistant qui l’a demandée (voir [Supprimer](#removing)).

## Erreurs {#errors}

Toutes les erreurs ont la même forme. `message` est une phrase que vous pouvez montrer à quelqu’un ; citez `correlation_id` quand vous nous écrivez.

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

| Statut | `code` | Quand |
|---|---|---|
| 400 | `invalid_request` | Un champ manque, n’est pas autorisé ou n’a pas la bonne forme (`details.issues` les liste un par un), le corps n’est pas du JSON, ou un curseur a expiré |
| 401 | `invalid_token` | Aucune clé, ou une clé fausse, expirée ou supprimée |
| 403 | `scope_required` | La clé n’a pas la case nécessaire. `details.scope` nomme celle qu’il lui faut |
| 404 | `not_found` | Rien avec cet ID dans votre compte, y compris l’ID de quelqu’un d’autre ou un ID mal formé |
| 405 | `method_not_allowed` | L’adresse existe, mais pas pour cette méthode, par exemple un `POST` vers `/teams` |
| 409 | `conflict` | Cela existe déjà, par exemple un outil déjà en favori |
| 413 | `payload_too_large` | Le corps dépasse 64 Ko |
| 429 | `rate_limited` | Trop de requêtes. Attendez `Retry-After` secondes |
| 500 | `internal` | Un problème est survenu de notre côté |

## Pages de résultats {#pages-of-results}

Les listes renvoient 20 éléments, sauf si vous en demandez entre 1 et 50 avec `limit`. S’il en reste, `meta.next_cursor` contient un curseur ; renvoyez-le comme `cursor` avec la même requête. Quand il vaut `null`, vous avez tout.

```bash
curl "$ZTOOLS_API/history?limit=50" -H "Authorization: Bearer $ZTOOLS_KEY"
curl "$ZTOOLS_API/history?limit=50&cursor=eyJyIjoi…" -H "Authorization: Bearer $ZTOOLS_KEY"
```

Un curseur dure 15 minutes et ne fonctionne que pour la requête qui l’a créé. Ensuite, recommencez sans lui.

Chaque liste a un ordre fixe, indiqué sous sa ressource ci-dessous. Quelques listes acceptent un filtre, écrit `field.eq=value`.

## Limites de débit {#rate-limits}

- **120 requêtes par minute** pour chaque clé ou assistant, pour qu’une boucle emballée s’arrête tôt.
- **Requêtes par jour** pour vous, toutes clés et tous assistants confondus : 5 000 avec Gratuit, 50 000 avec ZTools Pro, Growth Pro et Growth Pro Team, 100 000 avec Growth Ultimate et Growth Ultimate Team. La journée repart à minuit UTC.

Les réponses portent `RateLimit-Limit`, `RateLimit-Remaining` et `RateLimit-Reset` (secondes avant que la plus stricte des deux limites ne reparte). Un `429` ajoute `Retry-After`. Les requêtes refusées comptent aussi : réessayer dans une boucle serrée prolonge donc le refus.

## Supprimer {#removing}

Avec une clé cochée **Supprimer**, un `DELETE` supprime l’élément aussitôt et répond `204`.

Quand un assistant demande à supprimer quelque chose, rien ne disparaît tout de suite. L’API répond `202` :

```json
{
  "data": {
    "status": "pending_confirmation",
    "confirm_url": "https://ztools.zaions.com/developers/confirm/8a41c0d2-7e5b-4f3a-9c18-0b6d2e9f7a35",
    "expires_at": "2026-11-21T09:40:00.000Z"
  }
}
```

Vous ouvrez le lien, voyez ce que l’élément contient et ce qui part avec lui, et choisissez **Supprimer** ou **Conserver**. La demande expire après 10 minutes et rien n’est supprimé. Plus de détails dans [Assistants](./assistants.md#removing-waits-for-your-yes).

## Vos données ZTools {#your-ztools-data}

Chaque partie se lit avec sa case `:read`, crée et modifie avec `:write`, et supprime avec `:delete`.

### Favoris {#favorites}

Les outils que vous avez enregistrés avec le cœur, dans votre ordre (`sort_order`). L’ID d’un favori est l’ID de l’outil, celui de son adresse dans ZTools.

| | |
|---|---|
| Adresses | `GET /favorites` · `POST /favorites` · `GET`, `PATCH`, `DELETE /favorites/{tool_id}` |
| Champs | `id`, `tool_id`, `sort_order`, `added_at`, `updated_at` |
| Vous envoyez | `tool_id` (obligatoire), `sort_order` |

```bash
curl -X POST "$ZTOOLS_API/favorites" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"tool_id": "json-formatter"}'

curl -X DELETE "$ZTOOLS_API/favorites/json-formatter" -H "Authorization: Bearer $ZTOOLS_KEY"
```

### Préréglages {#presets}

Les réglages d’outils que vous avez enregistrés et nommés, la dernière modification en premier. `data` contient les réglages tels que l’outil les stocke ; `usage_count` est compté par ZTools. L’outil d’un préréglage est fixé à sa création et ne peut pas changer.

| | |
|---|---|
| Adresses | `GET /presets` · `POST /presets` · `GET`, `PATCH`, `DELETE /presets/{id}` |
| Filtre | `tool_id.eq` |
| Champs | `id`, `tool_id`, `name`, `description`, `tags`, `data`, `usage_count`, `created_at`, `updated_at` |
| Vous envoyez | `tool_id`, `name`, `data` (tous obligatoires à la création), `description`, `tags` |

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

Les clés à l’intérieur de `data` appartiennent à chaque outil et diffèrent d’un outil à l’autre. Lisez un préréglage créé dans ZTools pour en voir la forme avant d’en écrire un.

### Historique et tags {#history-and-tags}

Les exécutions d’outils que vous avez enregistrées, la plus récente en premier (`ran_at`). Les champs `input`, `output` et `options` d’une exécution sont fixés à l’enregistrement. Ensuite, seuls `note`, `tags`, `is_pinned` et `is_archived` changent, comme dans l’application. Vos tags d’historique forment leur propre liste, triée par nom.

| | |
|---|---|
| Adresses | `GET /history` · `POST /history` · `GET`, `PATCH`, `DELETE /history/{id}` · `GET /history_tags` · `POST /history_tags` · `GET`, `PATCH`, `DELETE /history_tags/{id}` |
| Champs de l’historique | `id`, `tool_id`, `input`, `output`, `options`, `operation`, `processing_ms`, `note`, `tags`, `is_pinned`, `is_archived`, `ran_at`, `updated_at` |
| Champs des tags | `id`, `name`, `color`, `created_at`, `updated_at` |
| Vous envoyez | historique : `tool_id` (obligatoire), puis n’importe lesquels parmi `input`, `output`, `options`, `operation`, `processing_ms`, `note`, `tags`, `is_pinned`, `is_archived` · tags : `name` (obligatoire), `color` |

```bash
curl -X PATCH "$ZTOOLS_API/history/5c9e0a1b-2d3f-4a5b-8c7d-6e9f0a1b2c3d" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"note": "Invoice export for October", "is_pinned": true}'
```

### Collections {#collections}

Les outils que vous avez regroupés pour un type de tâche, dans votre ordre. `tool_ids` liste les outils par ID.

| | |
|---|---|
| Adresses | `GET /collections` · `POST /collections` · `GET`, `PATCH`, `DELETE /collections/{id}` |
| Champs | `id`, `name`, `description`, `icon`, `color`, `tool_ids`, `sort_order`, `created_at`, `updated_at` |
| Vous envoyez | `name` (obligatoire), `description`, `icon`, `color`, `tool_ids`, `sort_order` |

```bash
curl -X POST "$ZTOOLS_API/collections" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Brand colors", "tool_ids": ["color-picker", "contrast-checker"]}'
```

Supprimer une collection ne supprime que le regroupement. Les outils qu’elle contient restent.

### Flux de travail {#workflows}

Les chaînes d’outils que vous avez construites, la dernière modification en premier. `nodes` contient les étapes et leurs réglages, `edges` la façon dont le résultat d’une étape alimente la suivante. `run_count` est compté par ZTools. Activer `is_public` permet à toute personne qui a le lien de l’ouvrir et de le copier, comme le partage dans l’application. Seuls vos propres flux de travail sont ici.

| | |
|---|---|
| Adresses | `GET /workflows` · `POST /workflows` · `GET`, `PATCH`, `DELETE /workflows/{id}` |
| Champs | `id`, `name`, `description`, `nodes`, `edges`, `is_public`, `author_name`, `run_count`, `created_at`, `updated_at` |
| Vous envoyez | `name`, `nodes`, `edges` (tous obligatoires à la création), `description`, `is_public`, `author_name` |

```bash
curl -X PATCH "$ZTOOLS_API/workflows/0e4a8b2c-6d1f-4c3e-a5b7-9f8e7d6c5b4a" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Resize, compress, rename"}'
```

### QR codes dynamiques et leurs scans {#dynamic-qr-codes}

Vos QR codes dynamiques, le plus récent en premier. L’ID d’un code est le code du lien court que son image ouvre. `destination` est l’endroit où un scan envoie les gens, une adresse `http` ou `https` ; désactiver `is_active` met le code en pause, et un scan affiche alors un avis. `scan_count` et `last_scan_at` sont tenus par ZTools.

Les scans sont en lecture seule, le plus récent en premier, filtrés par code avec `code.eq`. Chacun indique quand, et à peu près où et sur quel appareil. ZTools ne stocke aucune adresse IP.

| | |
|---|---|
| Adresses | `GET /qr_codes` · `POST /qr_codes` · `GET`, `PATCH`, `DELETE /qr_codes/{code}` · `GET /qr_scans` |
| Champs du code | `id`, `label`, `destination`, `is_active`, `scan_count`, `last_scan_at`, `created_at`, `updated_at` |
| Champs du scan | `id`, `code`, `scanned_at`, `country`, `region`, `city`, `device`, `os`, `browser`, `referer_host` |
| Vous envoyez | `destination` (obligatoire), `label`, `is_active` |

Changer la destination d’un code imprimé :

```bash
curl -X PATCH "$ZTOOLS_API/qr_codes/k7Qp2x" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"destination": "https://example.com/menu-winter"}'
```

Lire ses derniers scans :

```bash
curl "$ZTOOLS_API/qr_scans?code.eq=k7Qp2x&limit=50" -H "Authorization: Bearer $ZTOOLS_KEY"
```

Supprimer un code supprime aussi ses scans, et une copie imprimée ne dirige plus personne.

### Sites suivis {#tracked-sites}

Les sites où vous comptez les visites des robots d’IA, le plus récent en premier. `site_key` est la clé de votre pixel de visibilité, créée par ZTools. Les décomptes quotidiens de robots restent dans l’application.

| | |
|---|---|
| Adresses | `GET /tracked_sites` · `POST /tracked_sites` · `GET`, `PATCH`, `DELETE /tracked_sites/{id}` |
| Champs | `id`, `name`, `url`, `site_key`, `created_at` |
| Vous envoyez | `name`, `url` (les deux obligatoires) |

```bash
curl -X POST "$ZTOOLS_API/tracked_sites" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Shop", "url": "https://shop.example.com"}'
```

### Préférences {#preferences}

Un objet de réglages pour chaque domaine : `accessibility`, `i18n`, `appTheme`, `pushNotifications` et `notifications`. L’ID est le nom du domaine. Les préférences se lisent et se modifient, elles ne se suppriment jamais.

| | |
|---|---|
| Adresses | `GET /preferences` · `POST /preferences` · `GET`, `PATCH /preferences/{area}` |
| Champs | `id`, `key`, `value`, `updated_at` |
| Vous envoyez | `key` et `value` à la création ; `value` à la modification |

```bash
curl "$ZTOOLS_API/preferences/appTheme" -H "Authorization: Bearer $ZTOOLS_KEY"
```

`value` contient les réglages du domaine tels que l’application les garde. Pour changer un réglage, lisez le domaine, changez cette seule clé et renvoyez l’objet entier dans `value`.

### Notifications {#notifications}

Votre boîte de réception ZTools, le plus récent en premier. Vous pouvez la lire, marquer un élément comme lu ou non lu, et la vider. C’est ZTools qui écrit les notifications ; l’API ne peut pas en créer.

| | |
|---|---|
| Adresses | `GET /notifications` · `GET`, `PATCH`, `DELETE /notifications/{id}` |
| Champs | `id`, `type`, `title`, `body`, `priority`, `severity`, `action_url`, `action_text`, `source`, `expires_at`, `read_at`, `created_at` |
| Vous envoyez | `read_at` : une heure marque l’élément comme lu, `null` comme non lu |

```bash
curl -X PATCH "$ZTOOLS_API/notifications/9a8b7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"read_at": "2026-11-21T09:30:00Z"}'
```

## Partagé, en lecture seule {#shared-read-only}

Ces éléments concernent d’autres personnes : ils sont donc en lecture seule depuis l’extérieur de ZTools, quoi que dise la clé, et un `POST`, un `PATCH` ou un `DELETE` reçoit `405`. Tous demandent la case **Lire les éléments d’équipe et partagés** (`shared:read`), et chacun se lit avec `GET /<name>` pour une page et `GET /<name>/{id}` pour un élément.

| Adresse | Ce qu’il contient | Ordre |
|---|---|---|
| `/teams` | Les équipes dont vous êtes propriétaire ou membre : `name`, `seats`, `is_owner` | nom |
| `/team_members` | Qui est dans chaque équipe, par `display_name` et `role`, avec `is_you`. Ni e-mails ni photos. Filtrez avec `team_id.eq` | arrivée |
| `/workspaces` | Les espaces de travail de votre tableau de bord par `name`, et lequel est celui par défaut. Pas leur disposition | dernière modification |
| `/shared_links` | Les résultats d’outils que vous avez partagés : l’ID du lien, l’outil, le titre, la visibilité, le nombre d’ouvertures et la date d’expiration. Pas ce que le lien ouvre | plus récent |
| `/shared_documents` | Les documents juridiques que vous avez partagés par lien, avec le nombre d’ouvertures et d’exportations. Pas le texte du document | plus récent |
| `/comments` | Les commentaires que vous avez écrits sur du contenu d’outil partagé | plus récent |
| `/reviews` | Les avis que vous avez écrits sur des outils ZTools, avec leur note et le nombre de votes « utile » | plus récent |
| `/review_votes` | Les avis que vous avez marqués `helpful` ou `not-helpful` | plus récent |
| `/product_votes` | Les produits pour lesquels vous avez voté `up` ou `down` | plus récent |
| `/blog_posts` | Les articles publiés sur le blog ZTools : titre, extrait, tags et `url`. L’article lui-même est à `url` | plus récent |

```bash
curl "$ZTOOLS_API/team_members?team_id.eq=2b6f9d3e-1a4c-4e7b-8f0a-3c5d7e9f1b2a" \
  -H "Authorization: Bearer $ZTOOLS_KEY"
```

## Votre formule et son utilisation {#your-plan-and-use}

Chaque clé et chaque assistant les lit, sans case à cocher (`account:read`).

| Adresse | Ce qu’il contient |
|---|---|
| `GET /account` | Un élément : votre `plan` tel que ZTools le détermine, `ztools_pro`, une éventuelle formule d’essai et sa fin, les `limits` de votre formule (`null` veut dire sans limite), et `other_apps` : les quatre limites de clés, de requêtes par jour, d’adresses de webhook et d’assistants, avec les requêtes du jour |
| `GET /usage` | L’utilisation de Growth Suite par mois et par limite, la vôtre ou celle de votre équipe, le mois le plus récent en premier |
| `GET /token` | Ce qu’est la clé de cette requête et quelles portées elle détient ([exemple](./access-keys.md#checking-what-a-key-can-do)) |

```bash
curl "$ZTOOLS_API/account" -H "Authorization: Bearer $ZTOOLS_KEY"
```

Les paiements, le règlement et les ID de facturation ne sont jamais ici.

## Ce que l’API ne sert jamais {#what-the-api-never-serves}

Les enregistrements Speak et les notes vocales, les conversations avec l’assistant IA, les clés de fournisseur Growth Suite, les paiements, votre e-mail et la connexion Google, la connexion en deux étapes, les clés, secrets et connexions eux-mêmes, l’admin et les lignes privées des autres. Aucune adresse n’y mène, quoi qu’on ait coché pour la clé.
