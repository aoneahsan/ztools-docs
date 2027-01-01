---
id: assistants
title: "Conectar Claude, ChatGPT, Claude Code o Cursor con ZTools"
description: "Conecta Claude, ChatGPT, Claude Code o Cursor con ZTools por MCP, elige qué puede leer y cambiar, confirma las eliminaciones que pida y desconéctalo."
sidebar_label: "Asistentes"
sidebar_position: 3
topics: [developers, mcp, assistants, claude, chatgpt]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# Asistentes

**Conecta Claude, ChatGPT, Claude Code o Cursor y pídele que busque un ajuste guardado, ordene una colección o apunte un código QR a otro lugar.** Trabaja solo con lo que permitas y nunca elimina nada sin tu sí en ZTools. Todos los asistentes usan la misma dirección:

```text
https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp
```

Ese es el servidor MCP de ZTools. No necesitas una clave: el asistente te lleva a ZTools para que inicies sesión con Google y elijas qué puede hacer. **Otras aplicaciones**, en **Asistentes**, muestra la dirección con un botón para copiarla.

## Conectar {#connecting}

### Claude {#claude}

1. En Claude, abre **Settings**, luego **Connectors**, y elige **Add custom connector**.
2. Ponle el nombre ZTools y pega la dirección de arriba.
3. Elige **Connect**. Se abre ZTools; inicia sesión con Google y elige qué puede hacer Claude.

### ChatGPT {#chatgpt}

1. En ChatGPT, abre **Settings**, luego **Apps and connectors**, luego **Advanced**, y activa developer mode. Tu plan de ChatGPT debe permitir conectores personalizados.
2. Elige **Create**, ponle el nombre ZTools, pega la dirección de arriba y elige **OAuth**.
3. ChatGPT abre ZTools; inicia sesión con Google y elige qué puede hacer.

### Claude Code {#claude-code}

1. En una terminal, ejecuta:

   ```bash
   claude mcp add --transport http ztools https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp
   ```

2. Inicia Claude Code, escribe `/mcp`, elige **ztools** y luego **Authenticate**.
3. Tu navegador abre ZTools; inicia sesión con Google y elige qué puede hacer Claude Code.

### Cursor {#cursor}

1. Abre **Cursor Settings**, luego **MCP**, y agrega un servidor, o pon esto en `~/.cursor/mcp.json`:

   ```json
   {
     "mcpServers": {
       "ztools": { "url": "https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp" }
     }
   }
   ```

2. Cursor muestra que **ztools** necesita iniciar sesión. Elígelo.
3. ZTools se abre en tu navegador; inicia sesión con Google y elige qué puede hacer Cursor.

## Lo que aceptas {#what-you-agree-to}

La página que se abre se llama **Conectar Claude con ZTools**, con el nombre de tu asistente. Dice quién hizo la aplicación y a dónde te lleva de vuelta, y después muestra la misma cuadrícula que una clave de acceso: **Leer**, **Cambiar** y **Eliminar** para cada parte de tus datos de ZTools, y **Leer elementos compartidos y de equipo**. Tu plan, sus límites y el uso de hoy siempre están incluidos, solo lectura. [A qué llega cada casilla](./access-keys.md#what-each-tick-reaches) enumera las partes.

Puedes ponerle un nombre a la conexión, de hasta 60 caracteres, como “Claude en mi laptop”. Luego elige **Aprobar**, o **Rechazar** para no compartir nada. Una solicitud dura 10 minutos; después, vuelve a empezar la conexión desde el asistente.

Si el [inicio de sesión en dos pasos](./two-step-sign-in.md) está activado, al conectar se pide el código de tu aplicación de autenticación, incluso en un navegador recordado. Te enviamos un correo cada vez que se conecta un asistente.

El asistente solo ve las herramientas que permiten sus casillas. Puede listar, leer, crear y cambiar, y en cada parte con **Eliminar** marcado puede *pedir* que se elimine algo. Nunca puede llegar a lo que está en [la lista de nunca](./index.md#what-an-outside-app-can-never-reach), ni administrar claves, otras conexiones o el inicio de sesión en dos pasos.

## Para eliminar se espera tu sí {#removing-waits-for-your-yes}

Un asistente nunca elimina nada en un solo paso. Cuando le pides que borre un ajuste guardado, recibe un enlace a ZTools y te lo pasa:

```text
https://ztools.zaions.com/developers/confirm/<request id>
```

La página, **Confirmar una eliminación**, dice qué se pidió, qué contiene y qué se va con ello. En un código QR son sus escaneos, y un código impreso deja de llevar a la gente a su destino; en una colección es solo la agrupación, y las herramientas se quedan. Elige **Eliminar** o **Conservarlo**. Un modelo no puede decir que sí por ti.

La solicitud vence después de 10 minutos y no se elimina nada. Si eliges conservarlo, el asistente no recibe ninguna respuesta; la solicitud simplemente vence. Una solicitud pendiente también aparece en **Otras aplicaciones** como **Esperan tu respuesta**, con **Ver y decidir**.

## Cambiar el nombre y desconectar {#renaming-and-disconnecting}

Cada asistente conectado tiene una fila en **Otras aplicaciones**: su nombre, cuándo se conectó y cuándo se usó por última vez.

- **Cambiar nombre** cambia cómo se llama la fila. Déjalo vacío para volver al nombre propio del asistente.
- Elige **Eliminar** y pulsa otra vez: el asistente pierde el acceso de inmediato. Su siguiente solicitud se rechaza, y hay que volver a conectarlo desde cero.

## Cuántos puedes conectar {#how-many-you-can-connect}

Gratis permite 3 asistentes. ZTools Pro, Growth Pro y Growth Pro Team permiten 10; Growth Ultimate y Growth Ultimate Team permiten 25. Sus solicitudes cuentan para tus [solicitudes al día](./api.md#rate-limits), junto con las de tus claves.

## Lo que lee el asistente es lo que tú escribiste {#your-own-writing}

Los nombres de los ajustes guardados, las notas de las ejecuciones y las descripciones de las colecciones llegan al asistente como datos, exactamente como los escribiste. ZTools se lo indica al asistente. Aun así, si pegas en una nota un texto de otro lugar, el asistente que la lea después también leerá ese texto.

## Para quienes desarrollan clientes MCP {#for-mcp-client-developers}

El servidor habla MCP por Streamable HTTP en la dirección de arriba. Sin un token responde `401` con un encabezado `WWW-Authenticate` que apunta a los metadatos de su recurso protegido:

```text
https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/mcp/.well-known/oauth-protected-resource
```

El servidor de autorización es `https://luzmtjynzrxwqwzlswjq.supabase.co/auth/v1`, con registro dinámico de clientes y PKCE. Las herramientas se llaman `list_<resource>`, `get_<resource>`, `create_<resource>`, `update_<resource>` y `prepare_delete_<resource>`, con los recursos de [la API](./api.md). Una clave de acceso también sirve como token bearer, para un cliente que ejecutes tú.
