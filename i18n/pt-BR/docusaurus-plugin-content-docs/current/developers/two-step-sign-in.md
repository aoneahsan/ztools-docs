---
id: two-step-sign-in
title: "Login em duas etapas no ZTools"
description: "Ative o login em duas etapas do ZTools com um aplicativo autenticador, guarde seus dez códigos, lembre um navegador por 30 dias e saiba o que fazer sem o celular."
sidebar_label: "Login em duas etapas"
sidebar_position: 5
topics: [developers, security, two-step-sign-in, 2fa]
last_update:
  date: 2026-12-29
  author: The ZTools team
---

# Login em duas etapas

**Entrar com o Google é a primeira etapa. O login em duas etapas acrescenta um código de seis dígitos de um aplicativo autenticador no seu celular**, então uma sessão do Google sozinha não consegue abrir sua conta do ZTools, mostrar suas chaves de acesso nem conectar um assistente. Ele é opcional para todos, em todos os planos, e fica sempre ativado para a equipe do ZTools. Você o encontra em **Conta**, depois [**Segurança**](https://ztools.zaions.com/account/security).

## Como deixar tudo pronto {#setting-it-up}

1. Em **Segurança**, escolha **Configurar o login em duas etapas**.
2. **Leia o código.** Abra um aplicativo autenticador no celular (Google Authenticator, Microsoft Authenticator, 1Password ou qualquer um que aceite QR Code) e leia o código. Não consegue ler? Digite a chave mostrada abaixo dele. O aplicativo o mostra como ZTools, com o seu e-mail.
3. **Digite os seis dígitos** que o aplicativo mostra para o ZTools e escolha **Verificar o código**. Se ele não corresponder, veja se a hora do celular está no automático e digite o código mais recente.
4. **Guarde seus códigos de recuperação.** O ZTools mostra dez, uma única vez. Copie-os ou baixe-os como arquivo, marque **Salvei estes códigos em um lugar seguro** e escolha **Ativar o login em duas etapas**.

A partir do próximo login, o ZTools pede um código depois do Google.

## Códigos de recuperação {#recovery-codes}

Cada um dos dez códigos funciona uma vez, se o seu celular for perdido ou apagado. O ZTools guarda só uma impressão digital de cada código, então ninguém, nem a equipe do ZTools, pode mostrá-los a você de novo.

**Segurança** mostra quantos restam. Com três ou menos, aparece um aviso: crie novos enquanto ainda tem o seu celular. **Criar novos códigos de recuperação** exige um login nos últimos 10 minutos com um código do aplicativo e substitui o conjunto inteiro; os antigos deixam de funcionar.

## Entrar {#signing-in}

Depois do Google, digite o código do seu aplicativo autenticador. Os códigos mudam a cada 30 segundos, então use o mais recente. Depois de vários códigos que não correspondem, o ZTools pede que você espere alguns minutos.

### Lembrar um navegador {#remembering-a-browser}

Abaixo do código há **Lembrar este navegador por 30 dias**, desligado até você marcar. Marque só em um computador que você não divide com ninguém. Esse navegador então entra só com o Google até a data mostrada em **Segurança**. Uma visita não estende esse prazo.

Um navegador lembrado continua pedindo um código para mostrar uma chave ou um segredo de webhook, conectar um assistente, alterar o login em duas etapas ou abrir a administração.

**Segurança** lista todos os navegadores lembrados, com **Esquecer** em cada um e **Esquecer todos os navegadores** para todos. Sair da conta esquece o navegador de onde você sai. O aplicativo Android não lembra um navegador, então pede o código a cada login.

## Perdeu o celular {#losing-your-phone}

**Você ainda tem um código de recuperação.** Entre com o Google, escolha **Usar um código de recuperação** e digite um. Ele funciona uma vez e só entra nesse navegador. Depois, em até 10 minutos, escolha **Configurar um novo celular** em **Segurança** e leia o novo código. O celular perdido deixa de funcionar assim que o novo é verificado. Seus códigos de recuperação não mudam.

**Você não tem nem o celular nem um código de recuperação.** Escreva para nós em [ztools.zaions.com/contact](https://ztools.zaions.com/contact) e diga qual é a conta do ZTools. Depois que você comprovar que a conta é sua, a equipe do ZTools pode fazer uma redefinição pelo suporte.

## O que o suporte pode e não pode fazer {#what-support-can-and-cant-do}

Uma redefinição pelo suporte desativa o login em duas etapas na sua conta, esquece todos os navegadores lembrados e remove seus códigos de recuperação. Enviamos um e-mail quando isso acontece, e o motivo, com o número do seu pedido de ajuda, vai para o nosso registro de auditoria. Você pode ativar o login em duas etapas de novo em **Segurança** quando quiser.

O suporte não pode:

- ver seus códigos de recuperação, sua chave do autenticador, suas chaves de acesso nem seus segredos de webhook;
- ativar o login em duas etapas por você nem entrar como você;
- redefinir uma conta sem um motivo que indique o pedido correspondente.

Todos na equipe do ZTools entram com um código em cada visita à administração, e ninguém na equipe pode redefinir o próprio login em duas etapas nem o de outro administrador.

## Um novo celular ou a desativação {#a-new-phone-or-turning-it-off}

- **Configurar um novo celular** enquanto você ainda tem o antigo: leia o novo código, verifique-o, e os códigos do celular antigo deixam de funcionar.
- **Desativar o login em duas etapas** pede um código. Os navegadores lembrados são esquecidos, e os códigos de recuperação deixam de funcionar. Entrar com o Google volta a ser suficiente.

As contas da equipe do ZTools mantêm o login em duas etapas ativado.

## Logins recentes {#recent-sign-ins}

**Segurança** lista os últimos dez logins na sua conta: quando, como (Google, Google e um código, Google em um navegador lembrado ou Google e um código de recuperação) e em qual navegador, como “Chrome no Windows”. Nunca mostra um lugar. **Sair de todos os outros lugares** encerra todas as outras sessões e mantém este navegador conectado.
