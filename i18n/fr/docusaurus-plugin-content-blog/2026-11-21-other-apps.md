---
slug: other-apps-2026-11
title: "Vos données ZTools, depuis un script, un assistant ou votre serveur"
description: "Les clés d’accès, les connexions à Claude et ChatGPT, les webhooks signés et la connexion en deux étapes arrivent dans ZTools, chacun limité aux parties de vos données ZTools que vous cochez."
authors:
  - name: "The ZTools team"
    url: https://ztools.zaions.com
last_update:
  date: 2026-12-29
  author: The ZTools team
---

# Vos données ZTools, depuis un script, un assistant ou votre serveur

Vous avez un QR code sur un menu imprimé, et le menu change à chaque saison. Jusqu’ici, pour changer sa destination, il fallait ouvrir ZTools. Aujourd’hui, un script, un assistant ou votre propre serveur peut le faire pour vous.

<!-- truncate -->

## Trois façons d’entrer {#three-ways-in}

**Compte**, puis **Autres applications**, compte trois nouvelles parties, avec toutes les formules.

- **Les clés d’accès** permettent à un script ou à un tableur d’utiliser l’[API ZTools](/docs/developers/api) en votre nom : lister vos préréglages, enregistrer une exécution dans l’historique, diriger un QR code vers une nouvelle page.
- **Les assistants** connectent Claude, ChatGPT, Claude Code ou Cursor. Demandez à l’un d’eux de trouver un préréglage ou de ranger une collection. Quand il demande à supprimer quelque chose, ZTools vous pose d’abord la question, sur une page à part.
- **Les webhooks** envoient un message signé à votre serveur dès que quelque chose change, par exemple un scan de l’un de vos codes.

Chacun n’obtient que ce que vous cochez pour lui. Vos équipes, vos liens partagés et votre contenu public sont en lecture seule depuis l’extérieur. Les enregistrements Speak et les conversations avec l’assistant IA ne quittent jamais ZTools.

## Connexion en deux étapes {#two-step-sign-in}

**Compte**, puis **Sécurité**, peut désormais ajouter un code à six chiffres d’une application d’authentification après Google. Vous recevez dix codes de secours, et vous pouvez dispenser du code, pendant 30 jours, un navigateur que vous ne partagez pas.

## Pour en savoir plus {#where-to-read-more}

[ZTools pour les développeurs](/docs/developers) contient les détails : ce qu’atteint chaque case, chaque adresse de l’API avec un exemple, les événements de webhook et la façon de vérifier leurs signatures, et que faire si vous perdez votre téléphone.
