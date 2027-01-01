---
id: assistants
title: "Conectar o Claude, o ChatGPT, o Claude Code ou o Cursor ao ZTools"
description: "Conecte o Claude, o ChatGPT, o Claude Code ou o Cursor ao ZTools por MCP, escolha o que pode ler e alterar, confirme as remoções que pedir e desconecte."
sidebar_label: "Assistentes"
sidebar_position: 3
topics: [developers, mcp, assistants, claude, chatgpt]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# Assistentes

**Conecte o Claude, o ChatGPT, o Claude Code ou o Cursor e peça para achar uma predefinição, arrumar uma coleção ou apontar um QR Code para outro lugar.** Ele trabalha só com o que você permite e nunca remove nada sem o seu sim no ZTools. Todos os assistentes usam o mesmo endereço:

```text
https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp
```

Esse é o servidor MCP do ZTools. Você não precisa de chave: o assistente leva você ao ZTools para entrar com o Google e escolher o que ele pode fazer. **Outros aplicativos**, em **Assistentes**, mostra o endereço com um botão de copiar.

## Conectar {#connecting}

### Claude {#claude}

1. No Claude, abra **Settings**, depois **Connectors**, e escolha **Add custom connector**.
2. Dê o nome ZTools e cole o endereço acima.
3. Escolha **Connect**. O ZTools abre; entre com o Google e escolha o que o Claude pode fazer.

### ChatGPT {#chatgpt}

1. No ChatGPT, abra **Settings**, depois **Apps and connectors**, depois **Advanced**, e ligue o developer mode. Seu plano do ChatGPT precisa permitir conectores personalizados.
2. Escolha **Create**, dê o nome ZTools, cole o endereço acima e escolha **OAuth**.
3. O ChatGPT abre o ZTools; entre com o Google e escolha o que ele pode fazer.

### Claude Code {#claude-code}

1. Em um terminal, execute:

   ```bash
   claude mcp add --transport http ztools https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp
   ```

2. Inicie o Claude Code, digite `/mcp`, escolha **ztools** e depois **Authenticate**.
3. O navegador abre o ZTools; entre com o Google e escolha o que o Claude Code pode fazer.

### Cursor {#cursor}

1. Abra **Cursor Settings**, depois **MCP**, e adicione um servidor, ou coloque isto em `~/.cursor/mcp.json`:

   ```json
   {
     "mcpServers": {
       "ztools": { "url": "https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp" }
     }
   }
   ```

2. O Cursor mostra que o **ztools** precisa de login. Escolha-o.
3. O ZTools abre no navegador; entre com o Google e escolha o que o Cursor pode fazer.

## Com o que você concorda {#what-you-agree-to}

A página que abre se chama **Conectar Claude ao ZTools**, com o nome do seu assistente no lugar. Ela diz quem fez o aplicativo e para onde leva você de volta, e mostra a mesma grade de uma chave de acesso: **Ler**, **Alterar** e **Remover** para cada parte dos seus dados do ZTools, e **Ler itens da equipe e compartilhados**. Seu plano, os limites dele e o uso de hoje estão sempre incluídos, só leitura. [O que cada marcação alcança](./access-keys.md#what-each-tick-reaches) lista as partes.

Você pode dar um nome à conexão, com até 60 caracteres, como “Claude no meu notebook”. Depois escolha **Aprovar**, ou **Negar** para não compartilhar nada. Um pedido dura 10 minutos; depois disso, recomece a conexão pelo assistente.

Quando o [login em duas etapas](./two-step-sign-in.md) está ativado, conectar pede o código do seu aplicativo autenticador, mesmo em um navegador lembrado. Enviamos um e-mail cada vez que um assistente é conectado.

O assistente vê só as ferramentas que as marcações dele permitem. Ele pode listar, ler, criar e alterar e, em cada parte marcada com **Remover**, pode *pedir* para remover. Ele nunca chega ao que está na [lista do que fica de fora](./index.md#what-an-outside-app-can-never-reach) e não pode gerenciar chaves, outras conexões nem o login em duas etapas.

## Uma remoção espera o seu sim {#removing-waits-for-your-yes}

Um assistente nunca remove nada em uma só etapa. Quando você pede que ele exclua uma predefinição, ele recebe um link para o ZTools e o passa a você:

```text
https://ztools.zaions.com/developers/confirm/<request id>
```

A página **Confirmar uma remoção** diz o que foi pedido, o que o item contém e o que sai junto. Em um QR Code, são as leituras, e um código impresso deixa de levar as pessoas ao destino; em uma coleção, é só o agrupamento, e as ferramentas ficam. Escolha **Remover** ou **Manter**. Um modelo não pode dizer sim por você.

O pedido expira depois de 10 minutos, e nada é removido. Manter não envia resposta ao assistente; o pedido simplesmente expira. Um pedido pendente também aparece em **Outros aplicativos** como **Aguardando você**, com **Ver e decidir**.

## Renomear e desconectar {#renaming-and-disconnecting}

Cada assistente conectado tem uma linha em **Outros aplicativos**: o nome, quando foi conectado e quando foi usado pela última vez.

- **Renomear** muda o nome da linha. Deixe em branco para voltar ao nome do próprio assistente.
- Escolha **Remover** e pressione de novo: o assistente perde o acesso na hora. A próxima solicitação dele é recusada, e ele precisa ser conectado de novo do zero.

## Quantos você pode conectar {#how-many-you-can-connect}

O Grátis permite 3 assistentes. ZTools Pro, Growth Pro e Growth Pro Team permitem 10; Growth Ultimate e Growth Ultimate Team permitem 25. As solicitações deles contam nas suas [solicitações por dia](./api.md#rate-limits), junto com as das suas chaves.

## O que o assistente lê foi escrito por você {#your-own-writing}

Nomes de predefinições, notas em execuções salvas e descrições de coleções chegam ao assistente como dados, exatamente como você os escreveu. O ZTools informa isso ao assistente. Mesmo assim, se você colar em uma nota um texto de outro lugar, um assistente que a ler depois também vai ler esse texto.

## Para quem desenvolve clientes MCP {#for-mcp-client-developers}

O servidor fala MCP por Streamable HTTP no endereço acima. Sem um token, ele responde `401` com um cabeçalho `WWW-Authenticate` que aponta para os metadados do recurso protegido:

```text
https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp/.well-known/oauth-protected-resource
```

O servidor de autorização é `https://luzmtjynzrxwqwzlswjq.supabase.co/auth/v1`, com registro dinâmico de clientes e PKCE. As ferramentas se chamam `list_<resource>`, `get_<resource>`, `create_<resource>`, `update_<resource>` e `prepare_delete_<resource>`, com os recursos da [API](./api.md). Uma chave de acesso também funciona como bearer, para um cliente que você mesmo executa.
