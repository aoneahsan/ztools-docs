---
id: changelog
title: "Histórico de mudanças do ZTools para desenvolvedores"
description: "Mudanças na API, no servidor MCP, nos webhooks e no login em duas etapas do ZTools, da mais nova à mais antiga. A API está na v1; os limites estão na visão geral."
sidebar_label: "Histórico de mudanças para desenvolvedores"
sidebar_position: 6
topics: [developers, changelog]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# Histórico de mudanças para desenvolvedores

Do mais novo ao mais antigo. A versão atual da API é `v1`.

## 21 de novembro de 2026: a plataforma aberta {#2026-11-21}

- **[A API](./api.md).** Seus favoritos, predefinições, histórico e tags das ferramentas, coleções, fluxos de trabalho, QR Codes dinâmicos, sites monitorados, preferências e notificações, lidos e alterados com uma [chave de acesso](./access-keys.md) (`zt_pat_…`). Leituras de QR Code, equipes, espaços de trabalho, links e documentos compartilhados e conteúdo público são só leitura. O [documento OpenAPI](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.json) não precisa de chave.
- **[Assistentes](./assistants.md).** O Claude, o ChatGPT, o Claude Code e o Cursor se conectam por MCP com um login do Google e as marcações que você escolher. Uma remoção pedida por um assistente espera o seu sim no ZTools.
- **[Webhooks](./webhooks.md).** 20 eventos e um evento de teste, assinados com Standard Webhooks. Uma entrega leva o evento, a hora, o ID e o nome do item, a menos que o endereço tenha **Incluir o que foi escrito** ligado.
- **[Login em duas etapas](./two-step-sign-in.md).** Um código de um aplicativo autenticador depois do Google, dez códigos de recuperação e a opção de lembrar um navegador por 30 dias.
- As gravações do Speak e as conversas do assistente de IA não estão em nenhum deles e nunca saem do ZTools.
- Os limites por plano estão na [visão geral](./index.md#limits-on-each-plan). Não há feed de calendário.
