---
id: privacy
title: "Privacidad y analíticas: documentación de ZTools"
description: "Cómo funcionan las analíticas y el monitoreo de errores opcionales en el sitio de documentación de ZTools, qué opciones de compilación activan cada uno y qué puedes hacer para limitarlos."
sidebar_label: "Privacidad"
sidebar_position: 98
---

# Privacidad y analíticas

Esta página trata del sitio de documentación de ZTools en `ztools-docs.zaions.com`. Según su configuración de compilación, el sitio puede usar servicios de analíticas y de monitoreo de errores. Para los datos que introduces en la aplicación ZTools, lee la [política de privacidad de la aplicación](https://ztools.zaions.com/privacy-policy), que es aparte.

## 🔎 ¿Qué servicios pueden funcionar en el sitio de documentación? {#which-services-can-run-on-the-docs-site}

Cada servicio es opcional. El código fuente del sitio lo activa solo cuando su opción de compilación correspondiente tiene un valor.

| Servicio | Qué activa el código del sitio |
|---|---|
| Google Analytics 4 | Medición del tráfico de páginas cuando `GA_MEASUREMENT_ID` está definido. La configuración de Docusaurus solicita la anonimización de la IP. |
| Microsoft Clarity | Grabaciones de sesiones y mapas de calor cuando `CLARITY_PROJECT_ID` está definido. Lo que aparece en una grabación también depende de la configuración de enmascaramiento del proyecto de Clarity. |
| Amplitude | Páginas vistas, sesiones, atribución y descargas de archivos cuando `AMPLITUDE_API_KEY` está definido. La captura automática de interacciones con formularios y elementos está desactivada en la configuración del sitio. |
| Sentry | Informes de errores del navegador y una muestra de trazas de rendimiento cuando `SENTRY_DSN` está definido. El muestreo de trazas está configurado al 10%; la reproducción de sesiones está desactivada. |

Si la opción de Google Analytics o de Clarity no está definida, su script queda fuera de la compilación. Si la de Amplitude o la de Sentry no está definida, su SDK no se inicializa. La documentación funciona igual sin estos servicios.

## 📋 ¿Qué información puede llegar a estos servicios? {#what-information-can-reach-these-services}

Cuando están activados, estos servicios pueden recibir detalles de una visita, como las URL vistas, los sitios de procedencia, información del navegador y del dispositivo, eventos y el contexto de los errores. Una solicitud a un proveedor también puede exponerle tu dirección de red. Clarity puede grabar las interacciones con la página y su contenido, según su configuración de enmascaramiento. El repositorio no muestra la configuración de la cuenta de cada proveedor.

El código pide a Google Analytics que anonimice las direcciones IP e indica al SDK de Amplitude que no incluya una dirección IP en sus opciones de seguimiento. Ninguna de las dos opciones prueba que todos los proveedores excluyan los datos de ciudad o que nunca reciban una dirección de red completa. La reproducción de Sentry está desactivada, y un campo del rastro de navegación se reduce a la ruta; es posible que se envíe otro contexto de los errores. Evita poner información privada en una URL de la documentación.

Esta página describe las visitas al sitio de documentación. No describe el procesamiento de archivos, prompts, grabaciones de voz, dictado u otros datos que introduces en la [aplicación ZTools](https://ztools.zaions.com/privacy-policy). La política de la aplicación nombra a los proveedores que los tratan, entre ellos Anthropic para la IA compartida (OpenAI cuando el crédito compartido de Anthropic no está disponible), Groq para la transcripción y Polar para el pago de los planes.

## ⚙️ ¿Cómo puedo limitar las analíticas? {#how-can-i-limit-analytics}

El sitio de documentación no tiene un interruptor propio para las analíticas, y su código no actúa ante la señal Do Not Track de un navegador. Puedes usar la protección contra el rastreo de tu navegador o un bloqueador de contenido para limitar las solicitudes a estos servicios. Google también ofrece un [complemento de navegador para inhabilitar Analytics](https://tools.google.com/dlpage/gaoptout). Que una opción del navegador o un bloqueador detenga una solicitud depende de tu configuración.

## 🗓️ ¿Cuánto tiempo se conservan los datos? {#how-long-is-data-kept}

La conservación depende del proveedor activado y de la configuración de su cuenta. Esa configuración no se ha verificado para este sitio, así que esta página no promete una fecha fija de eliminación. Para preguntar por los datos de analíticas de la documentación, usa el formulario en [ztools.zaions.com/contact](https://ztools.zaions.com/contact).

## 🔗 ¿Dónde puedo comprobar la configuración? {#where-can-i-check-the-configuration}

El repositorio público muestra las [opciones de compilación](https://github.com/aoneahsan/ztools-docs/blob/main/docusaurus.config.ts) y la [inicialización del lado del cliente](https://github.com/aoneahsan/ztools-docs/blob/main/src/clientModules/third-party-analytics.ts). La configuración de las cuentas de los proveedores y los secretos de compilación no son públicos ahí.

Para saber cómo se tratan los datos de la aplicación, lee la [política de privacidad de ZTools](https://ztools.zaions.com/privacy-policy); para una pregunta sobre este sitio de documentación, usa el formulario en [ztools.zaions.com/contact](https://ztools.zaions.com/contact).

A qué puede llegar una clave de acceso, un asistente conectado o un webhook en tu cuenta de ZTools, y qué no sale nunca de ZTools, está en [ZTools para desarrolladores](/docs/developers#what-an-outside-app-can-reach).

*Última actualización: 21 de noviembre de 2026*
