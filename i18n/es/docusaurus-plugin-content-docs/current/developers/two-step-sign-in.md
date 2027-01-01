---
id: two-step-sign-in
title: "Inicio de sesión en dos pasos para ZTools"
description: "Activa el inicio de sesión en dos pasos de ZTools con una aplicación de autenticación, guarda tus diez códigos de recuperación, recuerda un navegador durante 30 días y mira qué hacer si pierdes el teléfono."
sidebar_label: "Inicio de sesión en dos pasos"
sidebar_position: 5
topics: [developers, security, two-step-sign-in, 2fa]
last_update:
  date: 2026-12-29
  author: The ZTools team
---

# Inicio de sesión en dos pasos

**Iniciar sesión con Google es el primer paso. El inicio de sesión en dos pasos agrega un código de seis dígitos de una aplicación de autenticación en tu teléfono**, así que una sesión de Google por sí sola no puede abrir tu cuenta de ZTools, mostrar tus claves de acceso ni conectar un asistente. Es opcional para todas las personas en todos los planes, y siempre está activado para el equipo de ZTools. Lo encuentras en **Cuenta**, luego [**Seguridad**](https://ztools.zaions.com/account/security).

## Prepararlo {#setting-it-up}

1. En **Seguridad**, elige **Configurar el inicio de sesión en dos pasos**.
2. **Escanea el código.** Abre una aplicación de autenticación en tu teléfono (Google Authenticator, Microsoft Authenticator, 1Password o cualquiera que lea códigos QR) y escanéalo. ¿No puedes escanearlo? Escribe la clave que aparece debajo. La aplicación lo muestra como ZTools con tu correo.
3. **Escribe los seis dígitos** que tu aplicación muestra para ZTools y elige **Comprobar el código**. Si no coincide, revisa que la hora del teléfono se ajuste automáticamente y escribe el código más reciente.
4. **Guarda tus códigos de recuperación.** ZTools muestra diez, una sola vez. Cópialos o descárgalos como archivo, marca **Guardé estos códigos en un lugar seguro** y elige **Activar el inicio de sesión en dos pasos**.

Desde el siguiente inicio de sesión, ZTools pide un código después de Google.

## Códigos de recuperación {#recovery-codes}

Cada uno de los diez códigos funciona una sola vez, si pierdes o borras tu teléfono. ZTools guarda solo una huella de cada código, así que nadie, ni siquiera el equipo de ZTools, puede volver a mostrártelos.

**Seguridad** muestra cuántos quedan. Cuando quedan tres o menos te avisa: crea otros nuevos mientras todavía tienes tu teléfono. **Crear códigos de recuperación nuevos** requiere haber iniciado sesión en los últimos 10 minutos con un código de tu aplicación, y reemplaza el conjunto completo; los anteriores dejan de funcionar.

## Iniciar sesión {#signing-in}

Después de Google, escribe el código de tu aplicación de autenticación. Los códigos cambian cada 30 segundos, así que usa el más reciente. Después de varios códigos que no coinciden, ZTools te pide esperar unos minutos.

### Recordar un navegador {#remembering-a-browser}

Debajo del código está **Recordar este navegador durante 30 días**, desactivado mientras no lo marques. Márcalo solo en una computadora que no compartas. Ese navegador inicia sesión solo con Google hasta la fecha que aparece en **Seguridad**. Una visita no la extiende.

En un navegador recordado se sigue pidiendo un código para mostrar una clave o el secreto de un webhook, conectar un asistente o cambiar el inicio de sesión en dos pasos.

**Seguridad** muestra todos los navegadores recordados, con **Olvidar** en cada uno y **Olvidar todos los navegadores** para todos. Al cerrar sesión se olvida el navegador en el que la cierras. La aplicación para Android no recuerda navegadores, así que pide el código en cada inicio de sesión.

## Si pierdes el teléfono {#losing-your-phone}

**Todavía tienes un código de recuperación.** Inicia sesión con Google, elige **Usar un código de recuperación** y escribe uno. Funciona una sola vez e inicia sesión solo en ese navegador. Luego, en un plazo de 10 minutos, elige **Configurar un teléfono nuevo** en **Seguridad** y escanea el código nuevo. El teléfono perdido deja de funcionar en cuanto se comprueba el nuevo. Tus códigos de recuperación no cambian.

**No tienes ni el teléfono ni un código de recuperación.** Escríbenos en [ztools.zaions.com/contact](https://ztools.zaions.com/contact) y di de qué cuenta de ZTools se trata. Cuando hayas demostrado que la cuenta es tuya, el equipo de ZTools puede hacer un restablecimiento de soporte.

## Lo que soporte puede y no puede hacer {#what-support-can-and-cant-do}

Un restablecimiento de soporte desactiva el inicio de sesión en dos pasos en tu cuenta, olvida todos los navegadores recordados y elimina tus códigos de recuperación. Te enviamos un correo cuando ocurre, y el motivo, con el ticket de tu solicitud de ayuda, queda en nuestro registro de auditoría. Puedes volver a activar el inicio de sesión en dos pasos en **Seguridad** cuando quieras.

Soporte no puede:

- ver tus códigos de recuperación, tu clave de autenticación, tus claves de acceso ni los secretos de tus webhooks;
- activar el inicio de sesión en dos pasos por ti ni iniciar sesión en tu nombre;
- restablecer una cuenta sin un motivo que indique su ticket.

Todas las personas del equipo de ZTools necesitan el inicio de sesión en dos pasos para abrir la administración, y nadie del equipo puede restablecer su propio inicio de sesión en dos pasos ni el de otra persona que administre.

## Un teléfono nuevo, o desactivarlo {#a-new-phone-or-turning-it-off}

- **Configurar un teléfono nuevo** mientras todavía tienes el anterior: escanea el código nuevo, compruébalo, y los códigos del teléfono anterior dejan de funcionar.
- **Desactivar el inicio de sesión en dos pasos** pide un código. Se olvidan los navegadores recordados y los códigos de recuperación dejan de funcionar. Vuelve a bastar con iniciar sesión con Google.

Las cuentas del equipo de ZTools mantienen activado el inicio de sesión en dos pasos.

## Inicios de sesión recientes {#recent-sign-ins}

**Seguridad** muestra los últimos diez inicios de sesión en tu cuenta: cuándo, cómo (Google, Google y un código, Google en un navegador recordado, o Google y un código de recuperación) y en qué navegador, como “Chrome en Windows”. Nunca muestra un lugar. **Cerrar sesión en todos los demás lugares** termina todas las demás sesiones y mantiene abierta la de este navegador.
