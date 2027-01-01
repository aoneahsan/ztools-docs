---
id: index
title: "ZTools para desarrolladores"
description: "Llega a tus favoritos, ajustes guardados, historial, colecciones, flujos de trabajo y códigos QR de ZTools desde un script, un asistente o tu servidor, y mira qué no toca nunca una aplicación."
sidebar_label: "Resumen"
sidebar_position: 0
slug: /developers
topics: [developers, api, mcp, webhooks]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# ZTools para desarrolladores

**Tus datos de ZTools se pueden leer y cambiar desde fuera de ZTools, con cosas que conectas tú.** Un script con una clave de acceso, un asistente como Claude o ChatGPT, o tu propio servidor, que se entera de cada cambio. Todo se configura en **Cuenta**, luego [**Otras aplicaciones**](https://ztools.zaions.com/account/other-apps), en todos los planes, incluido Gratis.

Una clave, un asistente o un webhook solo recibe lo que marques. Cada uno actúa en tu nombre y no ve nada que tú no puedas ver en ZTools.

## Tres formas de entrar {#three-ways-in}

| Forma | Para qué sirve | Más información |
|---|---|---|
| Clave de acceso y la API | Un script, una hoja de cálculo o tu propia aplicación lista tus ajustes guardados, guarda una ejecución en el historial o apunta un código QR a otro lugar | [Claves de acceso](./access-keys.md), [La API](./api.md) |
| Un asistente | Pídele a Claude, ChatGPT, Claude Code o Cursor “busca mis ajustes guardados de JSON” u “ordena mi colección Diseño” | [Asistentes](./assistants.md) |
| Webhooks | ZTools envía un mensaje firmado a tu servidor en cuanto algo cambia, como un escaneo de uno de tus códigos QR | [Webhooks](./webhooks.md) |

No hay feed de calendario. Nada en ZTools es un evento con fecha que tenga lugar en un calendario.

## Hasta dónde puede llegar una aplicación externa {#what-an-outside-app-can-reach}

| | Qué |
|---|---|
| **Leer y cambiar** | Tus favoritos, ajustes guardados, historial de herramientas y sus etiquetas, colecciones, flujos de trabajo, códigos QR dinámicos, sitios en seguimiento, preferencias y notificaciones. Los escaneos de tus códigos QR son de solo lectura. Las preferencias se pueden cambiar, pero nunca eliminar. |
| **Solo lectura** | Tus equipos y sus miembros, los espacios de trabajo del panel, los enlaces y documentos que compartiste, y el contenido público: tus comentarios, reseñas y votos, y el blog publicado de ZTools. Otras personas forman parte de esto, así que solo ZTools lo cambia. |
| **Siempre, solo lectura** | Tu plan, sus límites y el uso de hoy. Todas las claves y todos los asistentes pueden leerlos, marques lo que marques. |
| **Nunca** | Todo lo que está en la lista de abajo. |

Eliminar tiene su propia casilla en cada parte, desactivada mientras no la marques. Un asistente nunca elimina nada en un solo paso: lo pide, y nada se elimina hasta que digas que sí en ZTools.

### A qué no puede llegar nunca una aplicación externa {#what-an-outside-app-can-never-reach}

- Tu plan, tus pagos y la página de pago. Puede leer en qué plan estás; no puede cambiarlo.
- Tu dirección de correo electrónico y el inicio de sesión con Google.
- El inicio de sesión en dos pasos, los códigos de recuperación y los navegadores recordados.
- Las claves de acceso, los secretos de webhooks y los propios asistentes conectados.
- Las claves de proveedores de Growth Suite que guardaste. Siguen selladas con tu frase de contraseña.
- Las grabaciones de Speak y las conversaciones con el asistente de IA. Nunca salen de ZTools.
- Todo lo de administración y las filas privadas de otras personas.

## Las direcciones {#the-addresses}

| | Dirección |
|---|---|
| Base de la API | `https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1` |
| Documento OpenAPI | [`/openapi.json`](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.json) y [`/openapi.md`](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.md) bajo la base de la API, sin clave |
| Servidor MCP, para asistentes | `https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp` |

El documento OpenAPI se genera a partir de la misma lista de campos que entrega la API, así que nunca describe un campo que la API no devuelva.

## Límites de cada plan {#limits-on-each-plan}

| Plan | Claves de acceso | Solicitudes al día | Direcciones de webhooks | Asistentes conectados |
|---|---:|---:|---:|---:|
| Gratis | 5 | 5,000 | 3 | 3 |
| ZTools Pro, Growth Pro y Growth Pro Team | 25 | 50,000 | 20 | 10 |
| Growth Ultimate y Growth Ultimate Team | 50 | 100,000 | 40 | 25 |

Quien tiene dos planes recibe la cifra más alta. Las solicitudes suman todas tus claves y asistentes, y vuelven a empezar a medianoche UTC. **Uso respecto a tu plan**, en Otras aplicaciones, muestra la cuenta de hoy. Los planes están en la [página de planes](https://ztools.zaions.com/growth/pricing).

## Las claves y los secretos siguen ocultos hasta que vuelvas a iniciar sesión {#keys-and-secrets-stay-hidden}

Una clave o el secreto de un webhook se muestra al crearlo, y después solo durante los 10 minutos siguientes a un inicio de sesión reciente. Si el [inicio de sesión en dos pasos](./two-step-sign-in.md) está activado, ese inicio de sesión incluye el código de tu aplicación de autenticación. Si iniciaste sesión hace más tiempo, todo lo demás en Otras aplicaciones sigue funcionando, y ZTools te pide iniciar sesión otra vez antes de mostrar algo secreto.

Cada clave que creas, cada asistente que conectas y cada webhook que agregas te envía un correo, para que un cambio que no hiciste no pase inadvertido.

## En esta sección {#in-this-section}

- [Claves de acceso](./access-keys.md): crear, mostrar, reemplazar y eliminar una.
- [La API](./api.md): autenticar las solicitudes, errores, páginas de resultados y cada recurso con un ejemplo.
- [Asistentes](./assistants.md): Claude, ChatGPT, Claude Code y Cursor, paso a paso.
- [Webhooks](./webhooks.md): todos los eventos, qué lleva una entrega y cómo comprobar su firma.
- [Inicio de sesión en dos pasos](./two-step-sign-in.md): el código de tu teléfono, los códigos de recuperación y los navegadores recordados.
- [Historial de cambios para desarrolladores](./changelog.md): qué cambió aquí, de lo más reciente a lo más antiguo.

Las preguntas sobre la API van a [ztools.zaions.com/contact](https://ztools.zaions.com/contact).
