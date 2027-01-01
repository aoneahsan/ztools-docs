---
id: index
title: "ZTools para desenvolvedores"
description: "Acesse favoritos, predefinições, histórico, coleções, fluxos e QR Codes do ZTools com um script, um assistente ou o seu servidor, e veja o que fica de fora."
sidebar_label: "Visão geral"
sidebar_position: 0
slug: /developers
topics: [developers, api, mcp, webhooks]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# ZTools para desenvolvedores

**Seus dados do ZTools podem ser lidos e alterados de fora do ZTools, por coisas que você mesmo conecta.** Um script com uma chave de acesso, um assistente como o Claude ou o ChatGPT, ou o seu próprio servidor, avisado de cada mudança. Você configura tudo em **Conta**, depois [**Outros aplicativos**](https://ztools.zaions.com/account/other-apps), em todos os planos, inclusive no Grátis.

Uma chave, um assistente ou um webhook só recebe o que você marcar. Cada um age como você e não vê nada que você mesmo não possa ver no ZTools.

## Três formas de acesso {#three-ways-in}

| Forma | Para que serve | Leia mais |
|---|---|---|
| Chave de acesso e a API | Um script, uma planilha ou o seu próprio aplicativo lista suas predefinições, salva uma execução no histórico ou aponta um QR Code para outro lugar | [Chaves de acesso](./access-keys.md), [A API](./api.md) |
| Um assistente | Peça ao Claude, ao ChatGPT, ao Claude Code ou ao Cursor “ache minhas predefinições de JSON” ou “arrume minha coleção Design” | [Assistentes](./assistants.md) |
| Webhooks | O ZTools envia uma mensagem assinada ao seu servidor no momento em que algo muda, como uma leitura de um dos seus QR Codes | [Webhooks](./webhooks.md) |

Não há feed de calendário. Nada no ZTools é um evento com data que caberia em um calendário.

## O que um aplicativo externo pode acessar {#what-an-outside-app-can-reach}

| | O quê |
|---|---|
| **Ler e alterar** | Seus favoritos, predefinições, histórico de ferramentas e suas tags, coleções, fluxos de trabalho, QR Codes dinâmicos, sites monitorados, preferências e notificações. As leituras dos seus QR Codes são só leitura. As preferências podem ser alteradas, mas nunca removidas. |
| **Só leitura** | Suas equipes e seus membros, os espaços de trabalho do painel, os links e documentos que você compartilhou e o conteúdo público: seus comentários, avaliações e votos, e o blog publicado do ZTools. Outras pessoas fazem parte deles, então só o próprio ZTools os altera. |
| **Sempre, só leitura** | Seu plano, os limites dele e o uso de hoje. Toda chave e todo assistente podem lê-los, não importa o que você marque. |
| **Nunca** | Tudo o que está na lista abaixo. |

Remover tem uma marcação própria em cada parte, desligada até você marcar. Um assistente nunca remove nada em uma só etapa: ele pede, e nada sai até você dizer sim no ZTools.

### O que um aplicativo externo nunca pode acessar {#what-an-outside-app-can-never-reach}

- Seu plano, pagamentos e compras. Ele pode ler em que plano você está; não pode mudá-lo.
- Seu endereço de e-mail e o login do Google.
- Login em duas etapas, códigos de recuperação e navegadores lembrados.
- As próprias chaves de acesso, os segredos de webhook e os assistentes conectados.
- Chaves de provedor do Growth Suite que você salvou. Elas continuam lacradas com a sua frase-senha.
- Gravações do Speak e conversas do assistente de IA. Elas nunca saem do ZTools.
- Qualquer coisa na administração e as linhas privadas de outras pessoas.

## Os endereços {#the-addresses}

| | Endereço |
|---|---|
| Base da API | `https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1` |
| Documento OpenAPI | [`/openapi.json`](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.json) e [`/openapi.md`](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.md) sob a base da API, sem precisar de chave |
| Servidor MCP, para assistentes | `https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp` |

O documento OpenAPI é gerado da mesma lista de campos que a API serve, então nunca descreve um campo que a API não devolve.

## Limites de cada plano {#limits-on-each-plan}

| Plano | Chaves de acesso | Solicitações por dia | Endereços de webhook | Assistentes conectados |
|---|---:|---:|---:|---:|
| Grátis | 5 | 5,000 | 3 | 3 |
| ZTools Pro, Growth Pro e Growth Pro Team | 25 | 50,000 | 20 | 10 |
| Growth Ultimate e Growth Ultimate Team | 50 | 100,000 | 40 | 25 |

Quem tem dois planos fica com o número maior. As solicitações somam todas as suas chaves e assistentes e recomeçam à meia-noite UTC. **Uso em relação ao seu plano**, em Outros aplicativos, mostra a contagem de hoje. Os planos estão na [página de planos](https://ztools.zaions.com/growth/pricing).

## Chaves e segredos ficam ocultos até você entrar de novo {#keys-and-secrets-stay-hidden}

Uma chave ou um segredo de webhook aparece quando você o cria e, depois, só até 10 minutos após um novo login. Quando o [login em duas etapas](./two-step-sign-in.md) está ativado, esse login inclui o código do seu aplicativo autenticador. Se você entrou há mais tempo, todo o resto em Outros aplicativos continua funcionando, e o ZTools pede que você entre de novo antes de mostrar algo secreto.

Cada chave que você cria, cada assistente que conecta e cada webhook que adiciona gera um e-mail para você, para que uma mudança que não foi sua não passe despercebida.

## Nesta seção {#in-this-section}

- [Chaves de acesso](./access-keys.md): criar, mostrar, substituir e remover uma.
- [A API](./api.md): autenticar solicitações, erros, páginas de resultados e cada recurso com um exemplo.
- [Assistentes](./assistants.md): Claude, ChatGPT, Claude Code e Cursor, passo a passo.
- [Webhooks](./webhooks.md): cada evento, o que uma entrega leva e como conferir a assinatura.
- [Login em duas etapas](./two-step-sign-in.md): o código do seu celular, os códigos de recuperação e os navegadores lembrados.
- [Histórico de mudanças para desenvolvedores](./changelog.md): o que mudou aqui, do mais novo ao mais antigo.

Perguntas sobre a API vão para [ztools.zaions.com/contact](https://ztools.zaions.com/contact).
