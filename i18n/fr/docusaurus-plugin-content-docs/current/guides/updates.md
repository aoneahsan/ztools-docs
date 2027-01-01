---
title: "Comment ZTools reste à jour"
description: "Comment les applications web et Android de ZTools chargent une nouvelle version, ce que veut dire l’écran de mise à jour, quand une version est obligatoire, et pourquoi vos brouillons ne risquent rien."
topics: [guide, updates, android, pwa]
sidebar_label: "Comment ZTools reste à jour"
sidebar_position: 8
last_update:
  date: 2026-11-10
---

# Comment ZTools reste à jour

Vous n’avez rien à faire. ZTools charge une nouvelle version tout seul, à un moment qui n’interrompt aucune tâche.

## Sur le web {#on-the-web}

Un petit worker remarque la sortie d’une nouvelle version. Il ne met rien en cache ; son seul rôle est de prévenir la page. La page charge alors la nouvelle version à un moment sûr : un onglet ouvert ne reste donc pas sur une ancienne version.

## Sur Android {#on-android}

- Un nouveau build Android arrive par la mise à jour immédiate de Google Play dans l’application.
- Tout le reste, comme la correction d’un outil, arrive sous forme de mise à jour web signée, à distance, sans passer par le store.

## Ce que veut dire l’écran de mise à jour {#what-the-update-screen-means}

La plupart des versions ne vous demandent rien. Quand une version est obligatoire, ZTools affiche un écran de mise à jour qui dit pourquoi, avec un seul bouton, Mettre à jour. Touchez-le et reprenez où vous en étiez.

## Mon travail est-il en sécurité ? {#is-my-work-safe}

Oui. Rien de ce que vous avez saisi n’est perdu : les brouillons sont conservés d’une version à l’autre.

Si votre connexion tombe, un avis couvre la page jusqu’à votre retour en ligne. Il disparaît de lui-même, et rien de ce que vous avez saisi n’est perdu. La recherche de mises à jour attend elle aussi la connexion.

## Et ensuite {#next}

- [Installer ZTools comme une application (PWA)](/docs/guides/install-as-app)
- [Installer l’application Android](/docs/guides/android-app)
- [Historique des versions](/docs/changelog)
