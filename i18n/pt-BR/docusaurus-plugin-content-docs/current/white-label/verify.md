---
title: "Verificar uma licença"
description: "Como verificar uma licença white label do ZTools pela chave ou pelo domínio, o que traz o arquivo público de licença e por que só o certificado não é prova."
sidebar_label: "Verificar uma licença"
sidebar_position: 4
topics: [white-label, verification]
last_update:
  date: 2026-11-13
  author: The ZTools team
---

# Verificar uma licença

Qualquer pessoa pode verificar uma licença do ZTools na [página de verificação](https://ztools.zaions.com/verify-license). A verificação é feita pelo nosso serviço de licenciamento, que lê os registros no momento em que você pergunta.

## Pela chave {#by-key}

Cole a chave do certificado. Ela começa com `ZTOOLS-WL-`. A resposta mostra só dados públicos: para quem foi emitida, seus domínios e plataformas e suas datas. Nunca mostra um e-mail, um preço ou uma chave privada.

## Pelo domínio {#by-domain}

Informe o domínio em que uma instalação funciona. O serviço lê o arquivo que a instalação publica em:

```text
https://<domain>/.well-known/ztools-white-label-license.json
```

e confere a chave indicada nele. O arquivo tem esta forma:

```json
{
  "$schema": "ztools-white-label-license",
  "product": "ZTools",
  "publicKey": "ZTOOLS-WL-…",
  "client": "Client name",
  "domain": "tools.example.com",
  "verifyUrl": "https://ztools.zaions.com/verify-license?key=ZTOOLS-WL-…",
  "issuedAt": "2026-11-13"
}
```

O certificado em PDF fica ao lado dele, em `/.well-known/ztools-white-label-license.pdf`. Adicionamos os dois arquivos quando publicamos; o comprador não precisa fazer isso.

## O que as respostas querem dizer {#what-the-answers-mean}

| Resposta | Significado |
|---|---|
| Ativa | A chave é nossa e a licença está em vigor. |
| Em preparação | Paga; a instalação ainda não está no ar. |
| Revogada | A licença foi usada fora dos termos ou em um domínio que ela não cobre. |
| Domínio diferente | O arquivo deste domínio indica uma licença de outro domínio. |
| Nenhum arquivo | O domínio não publica nenhum arquivo de licença do ZTools. |
| Não respondeu | Não foi possível acessar o domínio. Verifique pela chave. |

Um certificado em PDF sozinho é só um registro. A prova é a verificação ao vivo.
