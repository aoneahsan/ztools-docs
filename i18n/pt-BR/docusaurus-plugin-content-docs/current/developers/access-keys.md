---
id: access-keys
title: "Chaves de acesso do ZTools"
description: "Crie uma chave de acesso para a API do ZTools, escolha o que ela pode ler, alterar ou remover e depois mostre, substitua ou remova. Ela só acessa os seus dados."
sidebar_label: "Chaves de acesso"
sidebar_position: 1
topics: [developers, api, access-keys]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# Chaves de acesso

**Uma chave de acesso permite que um script, uma planilha ou o seu próprio aplicativo use a [API do ZTools](./api.md) como você, só com o que você marcar.** As chaves têm a forma `zt_pat_…`. Você as cria em **Conta**, depois [**Outros aplicativos**](https://ztools.zaions.com/account/other-apps), em **Chaves de acesso**.

## Criar uma chave {#making-a-key}

1. Abra **Outros aplicativos** e escolha **Criar uma chave**.
2. Dê um nome conforme o lugar em que ela é usada, como “Leituras de QR na minha planilha”, para saber qual remover depois.
3. Marque o que ela pode fazer. Para cada parte dos seus dados do ZTools (Favoritos, Predefinições, Histórico e tags, Coleções, Fluxos de trabalho, QR Codes dinâmicos, Sites monitorados, Preferências, Notificações) há uma marcação **Ler**, uma **Alterar** e uma **Remover**. As preferências não podem ser removidas, então essa parte não tem a marcação Remover.
4. Marque **Ler itens da equipe e compartilhados** se a chave precisa das suas equipes, espaços de trabalho, links e documentos compartilhados ou do seu conteúdo público. Esses itens são só leitura, não importa o que você marque.
5. Escolha quando ela expira: 30, 90 ou 365 dias, ou **Nunca**.
6. Escolha **Criar a chave** e copie-a.

Toda chave também pode ler o seu plano, os limites dele e o uso de hoje, sem nenhuma marcação.

**Nunca é só para uma chave que lê.** Uma chave que altera ou remove coisas expira depois de 30, 90 ou 365 dias. A API recusa uma chave que altera e não tem data de expiração.

## O que cada marcação alcança {#what-each-tick-reaches}

| Parte | O que abrange | Os endereços da API |
|---|---|---|
| Favoritos | Ferramentas que você salvou com o coração | `/favorites` |
| Predefinições | Configurações de ferramentas que você salvou com um nome | `/presets` |
| Histórico e tags | O que você executou, com suas notas, itens fixados e tags | `/history`, `/history_tags` |
| Coleções | Ferramentas que você agrupou para um tipo de tarefa | `/collections` |
| Fluxos de trabalho | Sequências de ferramentas que você montou e quantas vezes rodaram | `/workflows` |
| QR Codes dinâmicos | Seus códigos, para onde apontam e suas leituras | `/qr_codes`, `/qr_scans` (as leituras dos códigos são só leitura) |
| Sites monitorados | Sites em que você conta visitas de robôs de IA | `/tracked_sites` |
| Preferências | Configurações de tema, idioma, acessibilidade e notificações | `/preferences` |
| Notificações | Sua caixa de entrada: ler, marcar como lida, limpar | `/notifications` |
| Ler itens da equipe e compartilhados | Equipes, membros, espaços de trabalho, links e documentos compartilhados, comentários, avaliações, votos, o blog | [Compartilhado, só leitura](./api.md#shared-read-only) |

Na API, essas marcações são escopos como `presets:read`, `presets:write` e `presets:delete`, e `shared:read` para os itens compartilhados. Uma solicitação fora deles responde `403` com o escopo de que precisava.

## Mostrar uma chave de novo {#showing-a-key-again}

O ZTools mostra a chave uma vez, quando você a cria. Você pode mostrá-la de novo até 10 minutos depois de entrar: escolha **Mostrar a chave** na linha dela. Se você entrou há mais tempo, a linha diz **Entre de novo para mostrar**. Entre com o Google de novo (e digite o código do seu aplicativo autenticador quando o [login em duas etapas](./two-step-sign-in.md) estiver ativado), e você volta direto para a mesma linha.

Ninguém na equipe do ZTools pode ver uma chave. A administração mostra só o nome da chave e os primeiros caracteres.

## Substituir uma chave {#replacing-a-key}

Escolha **Substituir** e pressione de novo. O ZTools cria uma chave nova com o mesmo nome e as mesmas marcações, e a antiga continua funcionando por 24 horas, então o seu script tem um dia para trocar. Se a chave antiga tinha data de expiração, a nova expira 90 dias depois da substituição; uma chave **Nunca** é substituída por outra que nunca expira. A linha antiga diz **Substituída · funciona até** esse horário. Enviamos um e-mail quando uma chave é substituída.

## Remover uma chave {#removing-a-key}

Escolha **Remover** e pressione de novo. Ela para de funcionar na hora. A próxima solicitação com ela responde `401`.

## Ver o que uma chave pode fazer {#checking-what-a-key-can-do}

Pergunte à API. `GET /token` responde com o tipo de credencial, o ID da sua conta e os escopos que ela tem:

```bash
curl https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/token \
  -H "Authorization: Bearer $ZTOOLS_KEY"
```

```json
{
  "data": {
    "kind": "pat",
    "user_id": "6f1c2a7e-0b3d-4c55-9a1e-2f8d7c4b9e10",
    "client_id": null,
    "scopes": ["account:read", "qr_codes:read", "qr_codes:write"]
  }
}
```

Cada linha em Outros aplicativos também mostra quando a chave foi criada, quando foi usada pela última vez e quando expira.

## Quantas você pode ter {#how-many-you-can-have}

O Grátis permite 5 chaves. ZTools Pro, Growth Pro e Growth Pro Team permitem 25; Growth Ultimate e Growth Ultimate Team permitem 50. Ao chegar ao limite, remova uma chave ou [veja planos com mais espaço](https://ztools.zaions.com/growth/pricing). Todos os limites estão na [visão geral](./index.md#limits-on-each-plan).

Deixe a chave fora do código que você compartilha e de repositórios públicos. Quem a tiver pode fazer tudo o que ela permite até você removê-la.
