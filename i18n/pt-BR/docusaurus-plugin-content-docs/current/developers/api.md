---
id: api
title: "A API do ZTools"
description: "A API REST do ZTools: URL base, o cabeçalho Authorization, o envelope de resposta, erros, páginas com cursor, limites de taxa e cada recurso com um exemplo em curl."
sidebar_label: "A API"
sidebar_position: 2
topics: [developers, api, rest, openapi]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# A API do ZTools

**A API do ZTools é uma API REST em JSON sobre os seus próprios dados do ZTools.** Cada solicitação leva uma [chave de acesso](./access-keys.md) e vai para uma só URL base:

```text
https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1
```

A descrição legível por máquina é o [documento OpenAPI](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.json) (também em [Markdown](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.md)). Ele não precisa de chave e é gerado da mesma lista de campos que a API serve. Os exemplos abaixo definem antes duas variáveis do shell:

```bash
export ZTOOLS_API="https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1"
export ZTOOLS_KEY="zt_pat_…"   # from Account → Other apps
```

## Autenticar as solicitações {#signing-requests}

Envie a chave como token bearer:

```bash
curl "$ZTOOLS_API/presets" -H "Authorization: Bearer $ZTOOLS_KEY"
```

Uma solicitação age como você. Ela vê exatamente as linhas que você vê no ZTools, e só nas partes marcadas para a chave. A API também aceita o token de login de um aplicativo que você conectou; os assistentes costumam chegar ao ZTools pelo [MCP](./assistants.md).

Os corpos são JSON com `Content-Type: application/json`, de até 64 KB. Um campo que o recurso não lista é recusado, nunca ignorado.

## O que volta {#what-comes-back}

Um item volta dentro de `data`:

```json
{ "data": { "id": "3d0c7f52-9b1e-4f0a-8c6d-51a2e7b04f19", "name": "Brand colors", "tool_ids": ["color-picker", "contrast-checker"] } }
```

Uma lista volta como uma página, com `meta`:

```json
{ "data": [ { "id": "…" }, { "id": "…" } ], "meta": { "next_cursor": "eyJyIjoi…", "limit": 20 } }
```

Uma criação responde `201` com o novo item. Uma remoção responde `204` sem corpo, ou `202` quando foi um assistente que pediu (veja [Remover](#removing)).

## Erros {#errors}

Todo erro tem a mesma forma. `message` é uma frase que você pode mostrar a uma pessoa; cite `correlation_id` quando escrever para nós.

```json
{
  "error": {
    "code": "scope_required",
    "message": "This credential needs the presets:write permission.",
    "details": { "scope": "presets:write" },
    "correlation_id": "req_228becbff290bcfa"
  }
}
```

| Status | `code` | Quando |
|---|---|---|
| 400 | `invalid_request` | Falta um campo, ele não é permitido ou tem a forma errada (`details.issues` lista cada caso), o corpo não é JSON ou um cursor expirou |
| 401 | `invalid_token` | Nenhuma chave, ou uma chave errada, expirada ou removida |
| 403 | `scope_required` | A chave não está marcada para isso. `details.scope` indica a marcação de que ela precisa |
| 404 | `not_found` | Não há nada com esse ID na sua conta, o que inclui o ID de outra pessoa e um ID malformado |
| 405 | `method_not_allowed` | O endereço existe, mas não para esse método, como um `POST` em `/teams` |
| 409 | `conflict` | Já existe, como uma ferramenta que já está nos favoritos |
| 413 | `payload_too_large` | O corpo tem mais de 64 KB |
| 429 | `rate_limited` | Solicitações demais. Espere `Retry-After` segundos |
| 500 | `internal` | Algo deu errado do nosso lado |

## Páginas de resultados {#pages-of-results}

As listas devolvem 20 itens, a menos que você peça entre 1 e 50 com `limit`. Quando há mais, `meta.next_cursor` traz um cursor; envie-o de volta como `cursor` com a mesma consulta. Quando é `null`, você já tem todos.

```bash
curl "$ZTOOLS_API/history?limit=50" -H "Authorization: Bearer $ZTOOLS_KEY"
curl "$ZTOOLS_API/history?limit=50&cursor=eyJyIjoi…" -H "Authorization: Bearer $ZTOOLS_KEY"
```

Um cursor dura 15 minutos e só funciona para a consulta que o gerou. Depois disso, recomece sem ele.

Cada lista tem uma ordem fixa, indicada no recurso dela abaixo. Algumas listas aceitam um filtro, escrito como `field.eq=value`.

## Limites de taxa {#rate-limits}

- **120 solicitações por minuto** para cada chave ou assistente, para que um loop descontrolado pare cedo.
- **Solicitações por dia** para você, somando todas as chaves e assistentes: 5.000 no Grátis, 50.000 no ZTools Pro, Growth Pro e Growth Pro Team, 100.000 no Growth Ultimate e Growth Ultimate Team. O dia recomeça à meia-noite UTC.

As respostas trazem `RateLimit-Limit`, `RateLimit-Remaining` e `RateLimit-Reset` (segundos até recomeçar o mais apertado dos dois limites). Um `429` acrescenta `Retry-After`. As solicitações recusadas também contam, então tentar de novo sem parar mantém você bloqueado.

## Remover {#removing}

Com uma chave marcada com **Remover**, um `DELETE` remove o item na hora e responde `204`.

Quando um assistente pede para remover algo, nada sai na hora. A API responde `202`:

```json
{
  "data": {
    "status": "pending_confirmation",
    "confirm_url": "https://ztools.zaions.com/developers/confirm/8a41c0d2-7e5b-4f3a-9c18-0b6d2e9f7a35",
    "expires_at": "2026-11-21T09:40:00.000Z"
  }
}
```

Você abre o link, vê o que o item contém e o que sai junto e escolhe **Remover** ou **Manter**. O pedido expira depois de 10 minutos, e nada é removido. Mais em [Assistentes](./assistants.md#removing-waits-for-your-yes).

## Seus dados do ZTools {#your-ztools-data}

Cada parte é lida com a marcação `:read`, criada e alterada com `:write` e removida com `:delete`.

### Favoritos {#favorites}

Ferramentas que você salvou com o coração, na sua própria ordem (`sort_order`). O ID de um favorito é o ID da ferramenta, o mesmo que está no endereço dela no ZTools.

| | |
|---|---|
| Endereços | `GET /favorites` · `POST /favorites` · `GET`, `PATCH`, `DELETE /favorites/{tool_id}` |
| Campos | `id`, `tool_id`, `sort_order`, `added_at`, `updated_at` |
| Você envia | `tool_id` (obrigatório), `sort_order` |

```bash
curl -X POST "$ZTOOLS_API/favorites" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"tool_id": "json-formatter"}'

curl -X DELETE "$ZTOOLS_API/favorites/json-formatter" -H "Authorization: Bearer $ZTOOLS_KEY"
```

### Predefinições {#presets}

Configurações de ferramentas que você salvou com um nome, a mudança mais recente primeiro. `data` traz as configurações como a ferramenta as guarda; `usage_count` é contado pelo ZTools. A ferramenta de uma predefinição é definida na criação e não pode ser alterada.

| | |
|---|---|
| Endereços | `GET /presets` · `POST /presets` · `GET`, `PATCH`, `DELETE /presets/{id}` |
| Filtro | `tool_id.eq` |
| Campos | `id`, `tool_id`, `name`, `description`, `tags`, `data`, `usage_count`, `created_at`, `updated_at` |
| Você envia | `tool_id`, `name`, `data` (todos obrigatórios na criação), `description`, `tags` |

```bash
curl "$ZTOOLS_API/presets?tool_id.eq=json-formatter" -H "Authorization: Bearer $ZTOOLS_KEY"
```

```json
{
  "data": [
    {
      "id": "b7e2d1c4-5a3f-4e8b-9d60-1f2c3a4b5c6d",
      "tool_id": "json-formatter",
      "name": "API responses, 2 spaces",
      "description": null,
      "tags": ["work"],
      "data": { "indent": 2, "sortKeys": true },
      "usage_count": 14,
      "created_at": "2026-10-02T08:14:31.000Z",
      "updated_at": "2026-11-18T16:40:05.000Z"
    }
  ],
  "meta": { "next_cursor": null, "limit": 20 }
}
```

As chaves dentro de `data` pertencem a cada ferramenta e mudam de uma para outra. Leia uma predefinição que você criou no ZTools para ver a forma antes de escrever uma.

### Histórico e tags {#history-and-tags}

Execuções de ferramentas que você salvou, a mais recente primeiro (`ran_at`). `input`, `output` e `options` de uma execução são definidos quando ela é salva. Depois disso, só `note`, `tags`, `is_pinned` e `is_archived` mudam, como no aplicativo. As tags do histórico têm uma lista própria, em ordem de nome.

| | |
|---|---|
| Endereços | `GET /history` · `POST /history` · `GET`, `PATCH`, `DELETE /history/{id}` · `GET /history_tags` · `POST /history_tags` · `GET`, `PATCH`, `DELETE /history_tags/{id}` |
| Campos do histórico | `id`, `tool_id`, `input`, `output`, `options`, `operation`, `processing_ms`, `note`, `tags`, `is_pinned`, `is_archived`, `ran_at`, `updated_at` |
| Campos das tags | `id`, `name`, `color`, `created_at`, `updated_at` |
| Você envia | histórico: `tool_id` (obrigatório) e depois qualquer um de `input`, `output`, `options`, `operation`, `processing_ms`, `note`, `tags`, `is_pinned`, `is_archived` · tags: `name` (obrigatório), `color` |

```bash
curl -X PATCH "$ZTOOLS_API/history/5c9e0a1b-2d3f-4a5b-8c7d-6e9f0a1b2c3d" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"note": "Invoice export for October", "is_pinned": true}'
```

### Coleções {#collections}

Ferramentas que você agrupou para um tipo de tarefa, na sua própria ordem. `tool_ids` lista as ferramentas pelo ID.

| | |
|---|---|
| Endereços | `GET /collections` · `POST /collections` · `GET`, `PATCH`, `DELETE /collections/{id}` |
| Campos | `id`, `name`, `description`, `icon`, `color`, `tool_ids`, `sort_order`, `created_at`, `updated_at` |
| Você envia | `name` (obrigatório), `description`, `icon`, `color`, `tool_ids`, `sort_order` |

```bash
curl -X POST "$ZTOOLS_API/collections" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Brand colors", "tool_ids": ["color-picker", "contrast-checker"]}'
```

Remover uma coleção remove só o agrupamento. As ferramentas dentro dela ficam.

### Fluxos de trabalho {#workflows}

Sequências de ferramentas que você montou, a mudança mais recente primeiro. `nodes` traz as etapas e suas configurações; `edges`, como a saída de uma etapa alimenta a seguinte. `run_count` é contado pelo ZTools. Definir `is_public` deixa qualquer pessoa com o link abrir e copiar o fluxo, como o compartilhamento no aplicativo. Só os seus próprios fluxos de trabalho estão aqui.

| | |
|---|---|
| Endereços | `GET /workflows` · `POST /workflows` · `GET`, `PATCH`, `DELETE /workflows/{id}` |
| Campos | `id`, `name`, `description`, `nodes`, `edges`, `is_public`, `author_name`, `run_count`, `created_at`, `updated_at` |
| Você envia | `name`, `nodes`, `edges` (todos obrigatórios na criação), `description`, `is_public`, `author_name` |

```bash
curl -X PATCH "$ZTOOLS_API/workflows/0e4a8b2c-6d1f-4c3e-a5b7-9f8e7d6c5b4a" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Resize, compress, rename"}'
```

### QR Codes dinâmicos e suas leituras {#dynamic-qr-codes}

Seus QR Codes dinâmicos, o mais novo primeiro. O ID de um código é o código do link curto que a imagem dele abre. `destination` é para onde uma leitura leva as pessoas, um endereço `http` ou `https`; desligar `is_active` pausa o código, e a leitura mostra um aviso. `scan_count` e `last_scan_at` são mantidos pelo ZTools.

As leituras de um código só podem ser lidas, a mais recente primeiro, filtradas por código com `code.eq`. Cada uma traz quando foi e, de forma aproximada, onde e em que dispositivo. O ZTools não armazena nenhum endereço IP.

| | |
|---|---|
| Endereços | `GET /qr_codes` · `POST /qr_codes` · `GET`, `PATCH`, `DELETE /qr_codes/{code}` · `GET /qr_scans` |
| Campos do código | `id`, `label`, `destination`, `is_active`, `scan_count`, `last_scan_at`, `created_at`, `updated_at` |
| Campos da leitura | `id`, `code`, `scanned_at`, `country`, `region`, `city`, `device`, `os`, `browser`, `referer_host` |
| Você envia | `destination` (obrigatório), `label`, `is_active` |

Aponte um código impresso para outro lugar:

```bash
curl -X PATCH "$ZTOOLS_API/qr_codes/k7Qp2x" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"destination": "https://example.com/menu-winter"}'
```

Leia as últimas leituras dele:

```bash
curl "$ZTOOLS_API/qr_scans?code.eq=k7Qp2x&limit=50" -H "Authorization: Bearer $ZTOOLS_KEY"
```

Remover um código remove também as leituras, e uma cópia impressa deixa de levar as pessoas ao destino.

### Sites monitorados {#tracked-sites}

Sites em que você conta visitas de robôs de IA, o mais novo primeiro. `site_key` é a chave do seu pixel de visibilidade, criada pelo ZTools. As contagens diárias de robôs ficam no aplicativo.

| | |
|---|---|
| Endereços | `GET /tracked_sites` · `POST /tracked_sites` · `GET`, `PATCH`, `DELETE /tracked_sites/{id}` |
| Campos | `id`, `name`, `url`, `site_key`, `created_at` |
| Você envia | `name`, `url` (ambos obrigatórios) |

```bash
curl -X POST "$ZTOOLS_API/tracked_sites" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"name": "Shop", "url": "https://shop.example.com"}'
```

### Preferências {#preferences}

Um objeto de configurações para cada área: `accessibility`, `i18n`, `appTheme`, `pushNotifications` e `notifications`. O ID é o nome da área. As preferências são lidas e alteradas, nunca removidas.

| | |
|---|---|
| Endereços | `GET /preferences` · `POST /preferences` · `GET`, `PATCH /preferences/{area}` |
| Campos | `id`, `key`, `value`, `updated_at` |
| Você envia | `key` e `value` na criação; `value` na alteração |

```bash
curl "$ZTOOLS_API/preferences/appTheme" -H "Authorization: Bearer $ZTOOLS_KEY"
```

`value` são as configurações da área como o aplicativo as guarda. Para mudar uma configuração, leia a área, altere só essa chave e envie o objeto inteiro de volta como `value`.

### Notificações {#notifications}

Sua caixa de entrada do ZTools, o mais novo primeiro. Você pode lê-la, marcar um item como lido ou não lido e limpá-la. Quem escreve as notificações é o ZTools; a API não pode criar uma.

| | |
|---|---|
| Endereços | `GET /notifications` · `GET`, `PATCH`, `DELETE /notifications/{id}` |
| Campos | `id`, `type`, `title`, `body`, `priority`, `severity`, `action_url`, `action_text`, `source`, `expires_at`, `read_at`, `created_at` |
| Você envia | `read_at`: um horário marca como lida, `null` marca como não lida |

```bash
curl -X PATCH "$ZTOOLS_API/notifications/9a8b7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d" \
  -H "Authorization: Bearer $ZTOOLS_KEY" -H "Content-Type: application/json" \
  -d '{"read_at": "2026-11-21T09:30:00Z"}'
```

## Compartilhado, só leitura {#shared-read-only}

Estes dados envolvem outras pessoas, então são só leitura fora do ZTools, não importa o que a chave diga: um `POST`, `PATCH` ou `DELETE` responde `405`. Todos precisam da marcação **Ler itens da equipe e compartilhados** (`shared:read`), e cada um é `GET /<name>` para uma página e `GET /<name>/{id}` para um item.

| Endereço | O que contém | Ordem |
|---|---|---|
| `/teams` | Equipes que são suas ou de que você participa: `name`, `seats`, `is_owner` | nome |
| `/team_members` | Quem está em cada equipe, por `display_name` e `role`, com `is_you`. Sem e-mails nem fotos. Filtre com `team_id.eq` | data de entrada |
| `/workspaces` | Os espaços de trabalho do seu painel por `name`, e qual é o padrão. Sem o layout | mudança mais recente |
| `/shared_links` | Resultados de ferramentas que você compartilhou: o ID do link, a ferramenta, o título, a visibilidade, quantas vezes foi aberto e quando expira. Sem o que ele abre | mais recente |
| `/shared_documents` | Documentos jurídicos que você compartilhou por link, com o número de aberturas e de exportações. Sem o texto do documento | mais recente |
| `/comments` | Comentários que você escreveu em conteúdo de ferramentas compartilhado | mais recente |
| `/reviews` | Avaliações que você escreveu de ferramentas do ZTools, com a nota e o número de votos úteis | mais recente |
| `/review_votes` | Avaliações que você marcou como `helpful` ou `not-helpful` | mais recente |
| `/product_votes` | Produtos em que você votou `up` ou `down` | mais recente |
| `/blog_posts` | Posts publicados no blog do ZTools: título, resumo, tags e `url`. O artigo em si está em `url` | mais recente |

```bash
curl "$ZTOOLS_API/team_members?team_id.eq=2b6f9d3e-1a4c-4e7b-8f0a-3c5d7e9f1b2a" \
  -H "Authorization: Bearer $ZTOOLS_KEY"
```

## Seu plano e seu uso {#your-plan-and-use}

Toda chave e todo assistente leem estes dados, sem nenhuma marcação (`account:read`).

| Endereço | O que contém |
|---|---|
| `GET /account` | Um item: seu `plan`, como o ZTools o determina, `ztools_pro`, um eventual plano em teste e quando termina, os `limits` do seu plano (`null` quer dizer sem limite) e `other_apps`: os quatro limites de chaves, solicitações por dia, endereços de webhook e assistentes, com as solicitações de hoje |
| `GET /usage` | O uso do Growth Suite por mês e por limite, seu ou da sua equipe, o mês mais recente primeiro |
| `GET /token` | O que é a chave desta solicitação e quais escopos ela tem ([exemplo](./access-keys.md#checking-what-a-key-can-do)) |

```bash
curl "$ZTOOLS_API/account" -H "Authorization: Bearer $ZTOOLS_KEY"
```

Pagamentos, compras e IDs de cobrança nunca estão aqui.

## O que a API nunca fornece {#what-the-api-never-serves}

Gravações do Speak e notas de voz, conversas do assistente de IA, chaves de provedor do Growth Suite, pagamentos, seu e-mail e o login do Google, o login em duas etapas, as próprias chaves, segredos e conexões, a administração e as linhas privadas de outras pessoas. Nenhum endereço chega a eles, não importa o que esteja marcado em uma chave.
