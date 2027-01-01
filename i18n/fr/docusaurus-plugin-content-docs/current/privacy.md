---
id: privacy
title: "Confidentialité et statistiques : documentation ZTools"
description: "Comment fonctionnent les statistiques et le suivi des erreurs facultatifs sur le site de documentation ZTools, quels réglages de build les activent, et ce que vous pouvez faire pour les limiter."
sidebar_label: "Confidentialité"
sidebar_position: 98
---

# Confidentialité et statistiques

Cette page concerne le site de documentation ZTools sur `ztools-docs.zaions.com`. Selon sa configuration de build, le site peut utiliser des services de statistiques et de suivi des erreurs. Pour les données que vous saisissez dans l’application ZTools, lisez la [politique de confidentialité de l’application](https://ztools.zaions.com/privacy-policy), qui est distincte.

## 🔎 Quels services peuvent tourner sur le site de documentation ? {#which-services-can-run-on-the-docs-site}

Chaque service est facultatif. Le code source du site ne l’active que si le réglage de build correspondant a une valeur.

| Service | Ce que le code du site active |
|---|---|
| Google Analytics 4 | La mesure du trafic des pages quand `GA_MEASUREMENT_ID` est défini. La configuration de Docusaurus demande l’anonymisation des adresses IP. |
| Microsoft Clarity | Les enregistrements de session et les cartes de chaleur quand `CLARITY_PROJECT_ID` est défini. Ce qui apparaît dans un enregistrement dépend aussi des réglages de masquage du projet Clarity. |
| Amplitude | Les pages vues, les sessions, l’attribution et les téléchargements de fichiers quand `AMPLITUDE_API_KEY` est défini. La capture automatique des interactions avec les formulaires et les éléments est désactivée dans la configuration du site. |
| Sentry | Les rapports d’erreurs du navigateur et un échantillon de traces de performance quand `SENTRY_DSN` est défini. L’échantillonnage des traces est réglé à 10 % ; la relecture de session est désactivée. |

Sans réglage pour Google Analytics ou Clarity, leur script est absent du build. Sans réglage pour Amplitude ou Sentry, leur SDK n’est pas initialisé. La documentation fonctionne aussi sans ces services.

## 📋 Quelles informations peuvent arriver à ces services ? {#what-information-can-reach-these-services}

Quand ils sont activés, ces services peuvent recevoir des détails sur une visite, comme les URL consultées, les référents, des informations sur le navigateur et l’appareil, les événements et le contexte des erreurs. Une requête vers un fournisseur peut aussi lui révéler votre adresse réseau. Clarity peut enregistrer les interactions avec la page et son contenu, selon ses réglages de masquage. Le dépôt ne montre pas les réglages de compte de chaque fournisseur.

Le code demande à Google Analytics d’anonymiser les adresses IP et indique au SDK d’Amplitude de ne pas inclure d’adresse IP dans ses options de suivi. Aucun de ces réglages ne prouve que tous les fournisseurs excluent les données de ville ou ne reçoivent jamais d’adresse réseau complète. La relecture de Sentry est désactivée, et un champ du fil de navigation est réduit à un chemin ; d’autres éléments du contexte d’erreur peuvent encore être envoyés. Évitez de mettre des informations privées dans une URL de la documentation.

Cette page décrit les visites du site de documentation. Elle ne décrit pas le traitement des fichiers, des prompts, des enregistrements vocaux, de la dictée ou d’autres données saisies dans l’[application ZTools](https://ztools.zaions.com/privacy-policy). La politique de l’application nomme les fournisseurs qui s’en chargent, dont Anthropic pour l’IA partagée (OpenAI quand le crédit partagé d’Anthropic est indisponible), Groq pour la transcription et Polar pour le paiement des formules.

## ⚙️ Comment limiter les statistiques ? {#how-can-i-limit-analytics}

Le site de documentation n’a pas d’interrupteur intégré pour les statistiques, et son code ne tient pas compte du signal Do Not Track d’un navigateur. Vous pouvez utiliser la protection contre le suivi de votre navigateur ou un bloqueur de contenu pour limiter les requêtes vers ces services. Google propose aussi un [module de navigateur pour désactiver Analytics](https://tools.google.com/dlpage/gaoptout). Qu’un réglage du navigateur ou un bloqueur arrête une requête dépend de votre installation.

## 🗓️ Combien de temps les données sont-elles conservées ? {#how-long-is-data-kept}

La conservation dépend du fournisseur activé et des réglages de son compte. Ces réglages n’ont pas été vérifiés pour ce site : cette page ne promet donc pas de date de suppression fixe. Pour une question sur les données statistiques de la documentation, utilisez le formulaire sur [ztools.zaions.com/contact](https://ztools.zaions.com/contact).

## 🔗 Où vérifier la configuration ? {#where-can-i-check-the-configuration}

Le dépôt public montre les [réglages de build](https://github.com/aoneahsan/ztools-docs/blob/main/docusaurus.config.ts) et l’[initialisation côté client](https://github.com/aoneahsan/ztools-docs/blob/main/src/clientModules/third-party-analytics.ts). Les réglages de compte des fournisseurs et les secrets de build n’y sont pas publics.

Pour le traitement des données par l’application, lisez la [politique de confidentialité de ZTools](https://ztools.zaions.com/privacy-policy) ; pour une question sur ce site de documentation, utilisez le formulaire sur [ztools.zaions.com/contact](https://ztools.zaions.com/contact).

Ce qu’une clé d’accès, un assistant connecté ou un webhook peut atteindre dans votre compte ZTools, et ce qui ne quitte jamais ZTools, se trouve dans [ZTools pour les développeurs](/docs/developers#what-an-outside-app-can-reach).

*Dernière mise à jour : 21 novembre 2026*
