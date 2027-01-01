---
id: two-step-sign-in
title: "Connexion en deux étapes pour ZTools"
description: "Activez la connexion en deux étapes de ZTools avec une application d’authentification, gardez vos dix codes de secours, mémorisez un navigateur pendant 30 jours, et sachez que faire après la perte d’un téléphone."
sidebar_label: "Connexion en deux étapes"
sidebar_position: 5
topics: [developers, security, two-step-sign-in, 2fa]
last_update:
  date: 2026-12-29
  author: The ZTools team
---

# Connexion en deux étapes

**Se connecter avec Google est la première étape. La connexion en deux étapes ajoute un code à six chiffres d’une application d’authentification sur votre téléphone** : une session Google ne suffit donc plus, à elle seule, pour ouvrir votre compte ZTools, afficher vos clés d’accès ou connecter un assistant. Elle est facultative pour tout le monde, avec toutes les formules, et toujours activée pour l’équipe ZTools. Vous la trouverez dans **Compte**, puis [**Sécurité**](https://ztools.zaions.com/account/security).

## Mise en place {#setting-it-up}

1. Dans **Sécurité**, choisissez **Configurer la connexion en deux étapes**.
2. **Scannez le code.** Ouvrez une application d’authentification sur votre téléphone (Google Authenticator, Microsoft Authenticator, 1Password ou toute application qui lit un QR code) et scannez-le. Impossible de le scanner ? Saisissez la clé affichée dessous. L’application l’affiche sous le nom ZTools, avec votre e-mail.
3. **Saisissez les six chiffres** que votre application affiche pour ZTools, et choisissez **Vérifier le code**. S’il ne correspond pas, vérifiez que l’heure du téléphone est réglée automatiquement, puis saisissez le code le plus récent.
4. **Gardez vos codes de secours.** ZTools en affiche dix, une seule fois. Copiez-les ou téléchargez-les dans un fichier, cochez **J’ai enregistré ces codes en lieu sûr**, et choisissez **Activer la connexion en deux étapes**.

À partir de la prochaine connexion, ZTools demande un code après Google.

## Codes de secours {#recovery-codes}

Chacun des dix codes fonctionne une fois, si votre téléphone est perdu ou réinitialisé. ZTools ne garde qu’une empreinte de chaque code : personne, pas même l’équipe ZTools, ne peut donc vous les montrer de nouveau.

**Sécurité** indique combien il en reste. À trois ou moins, un avertissement s’affiche : créez-en de nouveaux tant que vous avez encore votre téléphone. **Créer de nouveaux codes de secours** exige une connexion dans les 10 dernières minutes avec un code de votre application, et remplace tout le jeu ; les anciens cessent de fonctionner.

## Se connecter {#signing-in}

Après Google, saisissez le code de votre application d’authentification. Les codes changent toutes les 30 secondes : utilisez donc le plus récent. Après plusieurs codes incorrects, ZTools vous demande d’attendre quelques minutes.

### Mémoriser un navigateur {#remembering-a-browser}

Sous le code se trouve **Mémoriser ce navigateur pendant 30 jours**, décoché tant que vous ne le cochez pas. Ne le cochez que sur un ordinateur que vous ne partagez pas. Ce navigateur se connecte ensuite avec Google seul jusqu’à la date indiquée dans **Sécurité**. Une visite ne prolonge pas ce délai.

Un navigateur mémorisé demande quand même un code pour afficher une clé ou un secret de webhook, connecter un assistant, modifier la connexion en deux étapes ou ouvrir l’admin.

**Sécurité** liste tous les navigateurs mémorisés, avec **Oublier** pour chacun et **Oublier tous les navigateurs** pour l’ensemble. Se déconnecter oublie le navigateur où vous vous déconnectez. L’application Android ne mémorise pas de navigateur : elle demande donc le code à chaque connexion.

## Téléphone perdu {#losing-your-phone}

**Il vous reste un code de secours.** Connectez-vous avec Google, choisissez **Utiliser plutôt un code de secours** et saisissez-en un. Il fonctionne une seule fois et ne connecte que ce navigateur. Ensuite, dans les 10 minutes, choisissez **Configurer un nouveau téléphone** dans **Sécurité** et scannez le nouveau code. Le téléphone perdu cesse de fonctionner une fois le nouveau vérifié. Vos codes de secours ne changent pas.

**Vous n’avez ni votre téléphone ni un code de secours.** Écrivez-nous sur [ztools.zaions.com/contact](https://ztools.zaions.com/contact) en précisant de quel compte ZTools il s’agit. Une fois que vous avez montré que le compte est le vôtre, l’équipe ZTools peut faire une réinitialisation d’assistance.

## Ce que l’assistance peut et ne peut pas faire {#what-support-can-and-cant-do}

Une réinitialisation d’assistance désactive la connexion en deux étapes de votre compte, oublie tous les navigateurs mémorisés et supprime vos codes de secours. Nous vous envoyons un e-mail quand elle a lieu, et son motif, avec le ticket de votre demande d’aide, est inscrit dans notre journal d’audit. Vous pouvez réactiver la connexion en deux étapes dans **Sécurité** quand vous le voulez.

L’assistance ne peut pas :

- voir vos codes de secours, votre clé d’authentification, vos clés d’accès ni vos secrets de webhook ;
- activer la connexion en deux étapes à votre place, ni se connecter en votre nom ;
- réinitialiser un compte sans un motif qui cite son ticket.

Toute l’équipe ZTools se connecte avec un code à chaque visite de l’admin, et personne dans l’équipe ne peut réinitialiser sa propre connexion en deux étapes ni celle d’un autre admin.

## Changer de téléphone, ou désactiver {#a-new-phone-or-turning-it-off}

- **Configurer un nouveau téléphone**, tant que vous avez encore l’ancien : scannez le nouveau code, vérifiez-le, et les codes de l’ancien téléphone cessent de fonctionner.
- **Désactiver la connexion en deux étapes** demande un code. Les navigateurs mémorisés sont oubliés et les codes de secours cessent de fonctionner. Se connecter avec Google suffit de nouveau.

Les comptes de l’équipe ZTools gardent la connexion en deux étapes activée.

## Connexions récentes {#recent-sign-ins}

**Sécurité** liste les dix dernières connexions à votre compte : quand, comment (Google, Google et un code, Google sur un navigateur mémorisé, ou Google et un code de secours) et dans quel navigateur, par exemple « Chrome sur Windows ». Elle n’indique jamais de lieu. **Se déconnecter partout ailleurs** met fin à toutes les autres sessions et garde ce navigateur connecté.
