---
title: "Como o ZTools se mantém atualizado"
description: "Como os aplicativos web e Android do ZTools carregam uma nova versão, o que significa a tela de atualização, quando ela é obrigatória e como ficam os rascunhos."
topics: [guide, updates, android, pwa]
sidebar_label: "Como o ZTools se mantém atualizado"
sidebar_position: 8
last_update:
  date: 2026-11-10
---

# Como o ZTools se mantém atualizado

Você não precisa fazer nada. O ZTools carrega uma nova versão sozinho, em um momento que não interrompe uma tarefa.

## Na web {#on-the-web}

Um pequeno worker percebe quando sai uma nova versão. Ele não guarda nada em cache; sua única função é avisar a página. A página então carrega a nova versão em um momento seguro, para que uma aba aberta não fique em uma versão antiga.

## No Android {#on-android}

- Uma nova build do Android chega pela atualização imediata no aplicativo do Google Play.
- Todo o resto, como a correção de uma ferramenta, chega como uma atualização web assinada, pelo ar, sem passar pela loja.

## O que significa a tela de atualização {#what-the-update-screen-means}

A maioria das versões não exige nada de você. Quando uma versão é obrigatória, o ZTools mostra uma tela de atualização que diz por quê, com um só botão, Atualizar agora. Toque nele e continue de onde parou.

## Meu trabalho está seguro? {#is-my-work-safe}

Sim. Nada do que você digitou se perde: os rascunhos são mantidos na atualização.

Se a sua conexão cair, um aviso cobre a página até você voltar a ficar online. Ele some sozinho, e nada do que você digitou se perde. A verificação de atualização também espera a conexão.

## A seguir {#next}

- [Instalar o ZTools como aplicativo (PWA)](/docs/guides/install-as-app)
- [Instalar o aplicativo Android](/docs/guides/android-app)
- [Histórico de mudanças](/docs/changelog)
