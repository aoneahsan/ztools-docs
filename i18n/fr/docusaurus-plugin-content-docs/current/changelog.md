---
id: changelog
title: "Historique des versions de ZTools"
description: "Ce qui a changé dans ZTools et dans cette documentation, daté et du plus récent au plus ancien : nouveaux outils, formules et quotas, mises à jour, versions de l’application Android et plateforme ouverte."
topics: [changelog, release]
sidebar_label: "Historique des versions"
sidebar_position: 99
---

# Historique des versions

Du plus récent au plus ancien. Les versions Android sont listées quand elles sont compilées ; la ligne sur le Play Store indique laquelle vous pouvez installer aujourd’hui.

## 21 novembre 2026 : vos données ZTools depuis d’autres applications {#2026-11-21--your-ztools-data-from-other-apps}

- **Clés d’accès, assistants et webhooks.** Un script avec une clé d’accès, Claude, ChatGPT, Claude Code ou Cursor, ou votre propre serveur peuvent désormais accéder à vos favoris, préréglages, historique, collections, flux de travail, QR codes et plus encore, avec uniquement ce que vous cochez. Configurez-les dans Compte, puis Autres applications. Tout est dans [ZTools pour les développeurs](/docs/developers).
- **Connexion en deux étapes.** Ajoutez un code d’une application d’authentification après Google, dans Compte, puis Sécurité. Voir [Connexion en deux étapes](/docs/developers/two-step-sign-in).

## 16 novembre 2026 : les outils sur serveur, et ce que ZTools Pro y ajoute {#2026-11-16--the-server-tools-and-what-ztools-pro-adds-to-them}

- **Les outils qui tournent sur notre serveur sont en service.** Suppression d’arrière-plan, texte tiré d’images et de PDF scannés, agrandissement par IA, conversion audio et vidéo, transcription, sous-titres, Office en PDF et compression de PDF. Connectez-vous avec Google pour les utiliser ; votre fichier est supprimé juste après le traitement.
- **ZTools Pro relève leur quota quotidien,** comme il le fait déjà pour l’assistant IA et Speak. Gratuit garde son propre quota. Les formules sont sur la [page des formules](https://ztools.zaions.com/growth/pricing).
- **Annuler veut dire annuler.** Arrêter une tâche sur serveur pendant son démarrage n’affiche plus d’erreur ensuite.

## 10 novembre 2026 : mises à jour, quotas et promotions {#2026-11-10--updates-allowances-and-promotions}

- **Les mises à jour arrivent toutes seules dans les onglets ouverts.** Un petit worker qui ne met rien en cache remarque une nouvelle version, et la page la charge à un moment sûr. Quand une version est obligatoire, un écran de mise à jour dit pourquoi et propose un seul bouton, Mettre à jour. Voir [Comment ZTools reste à jour](/docs/guides/updates).
- **Les outils du navigateur n’ont pas de limite d’utilisation et ne demandent pas de compte.** Des quotas quotidiens ou mensuels ne s’appliquent qu’à l’assistant IA, à Speak et aux outils qui traitent des fichiers sur notre serveur. Chacun s’affiche à côté de la fonction et dépend de votre formule. Les formules sont sur la [page des formules](https://ztools.zaions.com/growth/pricing).
- **Une petite promotion.** Le tableau de bord et les pages d’outils affichent une publicité clairement signalée pour un autre produit de l’équipe ZTools, jamais pour ZTools lui-même. Les formules qui retirent les promotions ne l’affichent pas.
- Nouveau guide : [Comment ZTools reste à jour](/docs/guides/updates).

## 7 novembre 2026 : passer à ZTools {#2026-11-07--moving-to-ztools}

- [Les pages de comparatifs](https://ztools.zaions.com/alternatives) dans l’application, et les guides [Passer à ZTools](/docs/compare) ici. Chaque guide compare un autre site d’outils, avec des faits datés et sourcés.

## Android 2.31.0 : novembre 2026 (prochain envoi sur Play) {#android-2310--november-2026-next-play-upload}

Google Play distribue la 2.29.0. La version 2.31.0 est compilée et attend son envoi ; elle contient aussi tout ce qui est listé pour la 2.30.0, qui n’a jamais été envoyée.

- Les mises à jour web s’installent à distance, sans demande. Un nouveau build Android arrive par la mise à jour immédiate de Play dans l’application.
- Quand une version plus récente est obligatoire, l’application le dit et propose un seul bouton, Mettre à jour.
- La demande d’avis apparaît après quelque chose qui a marché pour vous, comme un résultat copié ou un outil exécuté, et pas à l’ouverture de l’application.
- Les panneaux du bas ne passent plus sous la barre de navigation.

## Android 2.30.0 : octobre 2026 (non envoyée) {#android-2300--october-2026-not-uploaded}

- Une disposition pour téléphone avec une barre d’application, une barre inférieure et des panneaux.
- Des visites guidées des pages principales.
- Un accueil et un en-tête de site rafraîchis.
- Les notifications s’activent dans les paramètres du compte, et non plus par une demande sur chaque page.
- Des corrections de mise en page sur les petits écrans.

## 28 octobre 2026 : guide de Speak {#2026-10-28--speak-guide}

- Nouveau guide : [Speak](/docs/guides/speak). Enregistrez une idée, puis relisez les notes et les tâches que Speak suggère.

## 27 octobre 2026 : visites, vue application sur téléphone et formules {#2026-10-27--tours-a-phone-app-view-and-plans}

- Des visites de page et une [présentation](https://ztools.zaions.com/walkthrough) en six écrans.
- Sur un téléphone, les écrans principaux s’ouvrent comme ceux d’une application, avec une barre en bas.
- Une formule gratuite et des formules payantes, réglées par Polar. Lisez [l’article de sortie](/blog/whats-new-2026-10).

## 26 octobre 2026 : pages du plan du site et du fil {#2026-10-26--sitemap-and-feed-pages}

- Une page lisible pour le [plan du site](/sitemap) et pour le [fil](/feed), plus `/feed.xml`. Chaque adresse du plan du site porte la date de sa dernière modification.

## 23 juillet 2026 : catalogue complet et guides {#2026-07-23--full-catalog-and-guides}

- Une page pour chaque outil du catalogue, classée par catégorie.
- Les premiers guides pratiques, dont l’application Android et l’installation de ZTools comme une application.

## 0.1.0 — 2026-05-06

Le site de documentation a ouvert avec Docusaurus 3, des pages pour 20 des outils les plus utilisés, un plan du site et un fil RSS, sur `ztools-docs.zaions.com` via GitHub Pages. Source : [github.com/aoneahsan/ztools-docs](https://github.com/aoneahsan/ztools-docs).
