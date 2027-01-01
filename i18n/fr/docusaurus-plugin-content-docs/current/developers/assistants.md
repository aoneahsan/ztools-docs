---
id: assistants
title: "Connecter Claude, ChatGPT, Claude Code ou Cursor à ZTools"
description: "Connectez Claude, ChatGPT, Claude Code ou Cursor à ZTools par MCP, choisissez ce qu’il peut lire et modifier, confirmez les suppressions qu’il demande, et déconnectez-le."
sidebar_label: "Assistants"
sidebar_position: 3
topics: [developers, mcp, assistants, claude, chatgpt]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# Assistants

**Connectez Claude, ChatGPT, Claude Code ou Cursor et demandez-lui de trouver un préréglage, de ranger une collection ou de changer la destination d’un QR code.** Il ne travaille qu’avec ce que vous autorisez, et ne supprime jamais rien sans votre accord dans ZTools. Tous les assistants utilisent la même adresse :

```text
https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp
```

C’est le serveur MCP de ZTools. Vous n’avez pas besoin de clé : l’assistant vous envoie vers ZTools pour vous connecter avec Google et choisir ce qu’il peut faire. **Autres applications**, sous **Assistants**, affiche l’adresse avec un bouton pour la copier.

## La connexion {#connecting}

### Claude {#claude}

1. Dans Claude, ouvrez **Settings**, puis **Connectors**, et choisissez **Add custom connector**.
2. Nommez-le ZTools et collez l’adresse ci-dessus.
3. Choisissez **Connect**. ZTools s’ouvre ; connectez-vous avec Google et choisissez ce que Claude peut faire.

### ChatGPT {#chatgpt}

1. Dans ChatGPT, ouvrez **Settings**, puis **Apps and connectors**, puis **Advanced**, et activez le mode développeur. Votre forfait ChatGPT doit autoriser les connecteurs personnalisés.
2. Choisissez **Create**, nommez-le ZTools, collez l’adresse ci-dessus et choisissez **OAuth**.
3. ChatGPT ouvre ZTools ; connectez-vous avec Google et choisissez ce qu’il peut faire.

### Claude Code {#claude-code}

1. Dans un terminal, lancez :

   ```bash
   claude mcp add --transport http ztools https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp
   ```

2. Démarrez Claude Code, tapez `/mcp`, choisissez **ztools**, puis **Authenticate**.
3. Votre navigateur ouvre ZTools ; connectez-vous avec Google et choisissez ce que Claude Code peut faire.

### Cursor {#cursor}

1. Ouvrez **Cursor Settings**, puis **MCP**, et ajoutez un serveur, ou placez ceci dans `~/.cursor/mcp.json` :

   ```json
   {
     "mcpServers": {
       "ztools": { "url": "https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp" }
     }
   }
   ```

2. Cursor indique que **ztools** demande une connexion. Choisissez-le.
3. ZTools s’ouvre dans votre navigateur ; connectez-vous avec Google et choisissez ce que Cursor peut faire.

## Ce que vous acceptez {#what-you-agree-to}

La page qui s’ouvre s’appelle **Connecter Claude à ZTools**, avec le nom de votre assistant. Elle dit qui a créé l’application et où elle vous renvoie, puis montre la même grille que pour une clé d’accès : **Lire**, **Modifier** et **Supprimer** pour chaque partie de vos données ZTools, et **Lire les éléments d’équipe et partagés**. Votre formule, ses limites et l’utilisation du jour sont toujours incluses, en lecture seule. [Ce qu’atteint chaque case](./access-keys.md#what-each-tick-reaches) liste les parties.

Vous pouvez nommer la connexion, avec 60 caractères au plus, par exemple « Claude sur mon portable ». Choisissez ensuite **Autoriser**, ou **Refuser** pour ne rien partager. Une demande dure 10 minutes ; passé ce délai, recommencez la connexion depuis l’assistant.

Quand la [connexion en deux étapes](./two-step-sign-in.md) est activée, connecter un assistant demande le code de votre application d’authentification, même sur un navigateur mémorisé. Nous vous envoyons un e-mail chaque fois qu’un assistant est connecté.

L’assistant ne voit que les outils que ses cases autorisent. Il peut lister, lire, créer et modifier, et pour chaque partie cochée **Supprimer**, il peut *demander* à supprimer. Il n’atteint jamais ce qui figure dans [la liste des interdits](./index.md#what-an-outside-app-can-never-reach), et il ne peut gérer ni les clés, ni les autres connexions, ni la connexion en deux étapes.

## Une suppression attend votre accord {#removing-waits-for-your-yes}

Un assistant ne supprime jamais rien en une seule étape. Quand vous lui demandez de supprimer un préréglage, il reçoit un lien vers ZTools et vous le transmet :

```text
https://ztools.zaions.com/developers/confirm/<request id>
```

La page **Confirmer une suppression** nomme ce qui a été demandé, ce que l’élément contient et ce qui part avec lui. Pour un QR code, ce sont ses scans, et un code imprimé ne dirige plus personne ; pour une collection, c’est le regroupement seulement, et les outils restent. Choisissez **Supprimer** ou **Conserver**. Un modèle ne peut pas dire oui à votre place.

La demande expire après 10 minutes, et rien n’est supprimé. Conserver l’élément n’envoie aucune réponse à l’assistant ; la demande expire simplement. Une demande en attente s’affiche aussi dans **Autres applications** sous **En attente de votre réponse**, avec **Voir et décider**.

## Renommer et déconnecter {#renaming-and-disconnecting}

Chaque assistant connecté a une ligne dans **Autres applications** : son nom, la date de sa connexion et celle de sa dernière utilisation.

- **Renommer** change le nom de la ligne. Laissez le champ vide pour revenir au nom de l’assistant.
- **Supprimer**, puis appuyez encore : l’assistant perd l’accès aussitôt. Sa requête suivante est refusée, et il faut refaire toute la connexion.

## Combien vous pouvez en connecter {#how-many-you-can-connect}

Gratuit autorise 3 assistants. ZTools Pro, Growth Pro et Growth Pro Team en autorisent 10 ; Growth Ultimate et Growth Ultimate Team en autorisent 25. Leurs requêtes comptent dans vos [requêtes par jour](./api.md#rate-limits), avec celles de vos clés.

## Ce que lit l’assistant, c’est votre propre texte {#your-own-writing}

Les noms de préréglages, les notes sur les exécutions enregistrées et les descriptions de collections reviennent à l’assistant comme des données, exactement telles que vous les avez écrites. ZTools le lui précise. Cependant, si vous collez dans une note un texte venu d’ailleurs, un assistant qui la lira plus tard lira aussi ce texte.

## Pour les développeurs de clients MCP {#for-mcp-client-developers}

Le serveur parle MCP sur Streamable HTTP à l’adresse ci-dessus. Sans jeton, il répond `401` avec un en-tête `WWW-Authenticate` qui pointe vers ses métadonnées de ressource protégée :

```text
https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp/.well-known/oauth-protected-resource
```

Le serveur d’autorisation est `https://luzmtjynzrxwqwzlswjq.supabase.co/auth/v1`, avec enregistrement dynamique des clients et PKCE. Les outils s’appellent `list_<resource>`, `get_<resource>`, `create_<resource>`, `update_<resource>` et `prepare_delete_<resource>`, avec les ressources de [l’API](./api.md). Une clé d’accès sert aussi de jeton bearer, pour un client que vous faites tourner vous-même.
