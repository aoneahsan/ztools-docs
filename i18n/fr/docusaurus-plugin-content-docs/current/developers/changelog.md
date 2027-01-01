---
id: changelog
title: "Historique des versions pour les développeurs ZTools"
description: "Les changements de l’API ZTools, du serveur MCP, des webhooks et de la connexion en deux étapes, datés et du plus récent au plus ancien. La version actuelle de l’API est la v1 ; les limites par formule sont dans la vue d’ensemble."
sidebar_label: "Historique des versions pour les développeurs"
sidebar_position: 6
topics: [developers, changelog]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# Historique des versions pour les développeurs

Du plus récent au plus ancien. La version actuelle de l’API est `v1`.

## 21 novembre 2026 : la plateforme ouverte {#2026-11-21}

- **[L’API](./api.md).** Vos favoris, préréglages, historique d’outils et tags, collections, flux de travail, QR codes dynamiques, sites suivis, préférences et notifications, à lire et à modifier avec une [clé d’accès](./access-keys.md) (`zt_pat_…`). Les scans de QR codes, les équipes, les espaces de travail, les liens et documents partagés et le contenu public sont en lecture seule. Le [document OpenAPI](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.json) ne demande pas de clé.
- **[Assistants](./assistants.md).** Claude, ChatGPT, Claude Code et Cursor se connectent par MCP, avec une connexion Google et les cases que vous choisissez. Une suppression demandée par un assistant attend votre accord dans ZTools.
- **[Webhooks](./webhooks.md).** 20 événements et un événement de test, signés selon Standard Webhooks. Un envoi contient l’événement, son heure, ainsi que l’ID et le nom de l’élément, sauf si **Inclure ce qui a été écrit** est activé pour l’adresse.
- **[Connexion en deux étapes](./two-step-sign-in.md).** Un code d’une application d’authentification après Google, dix codes de secours et, si vous le choisissez, un navigateur mémorisé pendant 30 jours.
- Les enregistrements Speak et les conversations avec l’assistant IA ne sont dans rien de tout cela, et ne quittent jamais ZTools.
- Les limites par formule sont dans la [vue d’ensemble](./index.md#limits-on-each-plan). Il n’y a pas de flux de calendrier.
