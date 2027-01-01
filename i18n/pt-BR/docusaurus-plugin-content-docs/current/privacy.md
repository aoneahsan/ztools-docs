---
id: privacy
title: "Privacidade e análises — Documentação do ZTools"
description: "Como funcionam as análises opcionais e o monitoramento de erros no site da documentação do ZTools, quais configurações de build os ativam e como limitá-los."
sidebar_label: "Privacidade"
sidebar_position: 98
---

# Privacidade e análises

Esta página trata do site da documentação do ZTools em `ztools-docs.zaions.com`. Conforme a configuração da build, o site pode usar serviços de análise e de monitoramento de erros. Para os dados que você insere no aplicativo ZTools, leia a [política de privacidade do aplicativo](https://ztools.zaions.com/privacy-policy), que é separada.

## 🔎 Quais serviços podem funcionar no site da documentação? {#which-services-can-run-on-the-docs-site}

Cada serviço é opcional. O código-fonte do site só o ativa quando a configuração de build correspondente tem um valor.

| Serviço | O que o código do site ativa |
|---|---|
| Google Analytics 4 | Medição do tráfego das páginas quando `GA_MEASUREMENT_ID` está definido. A configuração do Docusaurus solicita a anonimização do IP. |
| Microsoft Clarity | Gravações de sessão e mapas de calor quando `CLARITY_PROJECT_ID` está definido. O que aparece em uma gravação também depende das configurações de mascaramento do projeto no Clarity. |
| Amplitude | Visualizações de página, sessões, atribuição e downloads de arquivos quando `AMPLITUDE_API_KEY` está definido. A captura automática de interações com formulários e elementos está desativada na configuração do site. |
| Sentry | Relatórios de erros do navegador e traces de desempenho por amostragem quando `SENTRY_DSN` está definido. A amostragem de traces está configurada em 10%; a reprodução de sessão está desativada. |

Sem a configuração do Google Analytics ou do Clarity, o script correspondente fica fora da build. Sem a configuração do Amplitude ou do Sentry, o SDK correspondente não é inicializado. A documentação continua funcionando sem esses serviços.

## 📋 Que informações podem chegar a esses serviços? {#what-information-can-reach-these-services}

Quando ativados, esses serviços podem receber detalhes sobre uma visita, como URLs vistas, páginas de origem, informações do navegador e do dispositivo, eventos e contexto de erros. Uma solicitação a um provedor também pode expor a ele o seu endereço de rede. O Clarity pode gravar interações e conteúdo da página, conforme as configurações de mascaramento. O repositório não mostra as configurações da conta em cada provedor.

O código pede ao Google Analytics que anonimize os endereços IP e diz ao SDK do Amplitude para não incluir um endereço IP nas opções de rastreamento. Nenhuma das duas configurações prova que todos os provedores excluem dados de cidade ou nunca recebem um endereço de rede completo. A reprodução do Sentry está desativada, e um campo do registro de navegação é reduzido ao caminho da página; outros contextos de erro ainda podem ser enviados. Evite colocar informações privadas em uma URL da documentação.

Esta página descreve as visitas ao site da documentação. Ela não descreve o processamento de arquivos, prompts, gravações de voz, ditados ou outras entradas no [aplicativo ZTools](https://ztools.zaions.com/privacy-policy). A política do aplicativo indica os provedores que cuidam deles, incluindo a Anthropic para a IA compartilhada (a OpenAI quando o crédito compartilhado da Anthropic está indisponível), a Groq para transcrição e a Polar para pagamentos de planos.

## ⚙️ Como posso limitar as análises? {#how-can-i-limit-analytics}

O site da documentação não tem um botão próprio para desativar as análises, e o código dele não reage ao sinal Do Not Track do navegador. Você pode usar a proteção contra rastreamento do navegador ou um bloqueador de conteúdo para limitar as solicitações a esses serviços. O Google também oferece um [complemento de navegador para desativar o Analytics](https://tools.google.com/dlpage/gaoptout). Se uma configuração do navegador ou um bloqueador impede uma solicitação, depende da sua configuração.

## 🗓️ Por quanto tempo os dados são mantidos? {#how-long-is-data-kept}

A retenção depende do provedor ativado e das configurações da conta nele. Essas configurações não foram verificadas para este site, então esta página não promete uma data fixa de exclusão. Para perguntar sobre os dados de análise da documentação, use o formulário em [ztools.zaions.com/contact](https://ztools.zaions.com/contact).

## 🔗 Onde posso conferir a configuração? {#where-can-i-check-the-configuration}

O repositório público mostra as [configurações de build](https://github.com/aoneahsan/ztools-docs/blob/main/docusaurus.config.ts) e a [inicialização no lado do cliente](https://github.com/aoneahsan/ztools-docs/blob/main/src/clientModules/third-party-analytics.ts). As configurações das contas nos provedores e os segredos da build não são públicos ali.

Sobre o tratamento de dados no aplicativo, leia a [política de privacidade do ZTools](https://ztools.zaions.com/privacy-policy); para uma pergunta sobre este site de documentação, use o formulário em [ztools.zaions.com/contact](https://ztools.zaions.com/contact).

O que uma chave de acesso, um assistente conectado ou um webhook pode acessar na sua conta do ZTools, e o que nunca sai do ZTools, está em [ZTools para desenvolvedores](/docs/developers#what-an-outside-app-can-reach).

*Última atualização: 21 de novembro de 2026*
