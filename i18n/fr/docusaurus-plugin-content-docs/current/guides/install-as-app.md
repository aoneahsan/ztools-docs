---
title: "Installer ZTools comme une application (PWA)"
description: "Installez ZTools comme une application sur ordinateur, Android, iPhone et iPad, avec sa fenêtre et son icône, et une note honnête : il lui faut une connexion pour se charger, sans mode hors ligne."
topics: [guide, pwa, install, offline]
sidebar_label: "Installer comme une application (PWA)"
sidebar_position: 6
---

# Installer ZTools comme une application (PWA)

ZTools est une application web progressive installable. L’installer vous donne une icône sur l’écran d’accueil ou dans le Dock et une fenêtre à part, sans l’interface du navigateur : on dirait une application native.

## Ordinateur (Chrome, Edge, Brave) {#desktop-chrome-edge-brave}

Ouvrez [ztools.zaions.com](https://ztools.zaions.com) et cliquez sur l’**icône d’installation** dans la barre d’adresse (ou dans le menu du navigateur → *Installer ZTools…*). Il s’ouvre dans sa propre fenêtre et s’ajoute au lanceur ou au Dock.

## Android {#android}

Ouvrez le site dans Chrome, puis le menu → **Ajouter à l’écran d’accueil / Installer l’application**. (Pour une expérience native plus complète, l’[application du Play Store](/docs/guides/android-app) est aussi disponible.)

## iPhone / iPad {#iphone--ipad}

Ouvrez le site dans Safari, touchez **Partager → Sur l’écran d’accueil**. ZTools n’a pas d’application iOS : c’est donc ainsi qu’on le garde sur l’écran d’accueil d’un iPhone ou d’un iPad.

## Note honnête sur l’usage hors ligne {#honest-note-on-offline-use}

**ZTools exige actuellement une connexion internet pour se charger.** L’application désactive volontairement la mise en cache hors ligne afin de toujours servir la dernière version : il n’y a pas de cache de service worker, et vous ne pouvez donc pas l’ouvrir sans connexion. C’est un compromis assumé (la fraîcheur plutôt que le hors ligne).

Ce qui *est* local : une fois un outil chargé, les outils gratuits qui n’utilisent que le navigateur travaillent sur votre appareil, et vos données ne sont pas envoyées. « Installé comme une application » veut donc dire une fenêtre et une icône d’application, pas une disponibilité hors ligne. Si le hors ligne arrive plus tard, ce sera indiqué dans l’[historique des versions](/docs/changelog).

## Et ensuite {#next}

- [Tirer le meilleur de ZTools](/docs/guides/get-the-most-from-ztools)
- [Installer l’extension de navigateur](/docs/guides/browser-extension)
