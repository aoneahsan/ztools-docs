---
id: changelog
title: "Historial de cambios para desarrolladores de ZTools"
description: "Cambios en la API de ZTools, el servidor MCP, los webhooks y el inicio de sesión en dos pasos, de lo más reciente a lo más antiguo y con fechas. La versión actual de la API es v1; los límites de cada plan están en el resumen."
sidebar_label: "Historial de cambios para desarrolladores"
sidebar_position: 6
topics: [developers, changelog]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# Historial de cambios para desarrolladores

De lo más reciente a lo más antiguo. La versión actual de la API es `v1`.

## 21 de noviembre de 2026: la plataforma abierta {#2026-11-21}

- **[La API](./api.md).** Tus favoritos, ajustes guardados, historial de herramientas y etiquetas, colecciones, flujos de trabajo, códigos QR dinámicos, sitios en seguimiento, preferencias y notificaciones, que se leen y se cambian con una [clave de acceso](./access-keys.md) (`zt_pat_…`). Los escaneos de códigos QR, los equipos, los espacios de trabajo, los enlaces y documentos compartidos y el contenido público son de solo lectura. El [documento OpenAPI](https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/openapi.json) no necesita clave.
- **[Asistentes](./assistants.md).** Claude, ChatGPT, Claude Code y Cursor se conectan por MCP con un inicio de sesión de Google y las casillas que elijas. Una eliminación que pide un asistente espera tu sí en ZTools.
- **[Webhooks](./webhooks.md).** 20 eventos y un evento de prueba, firmados con Standard Webhooks. Una entrega lleva el evento, su hora y el id y el nombre del elemento, salvo que la dirección tenga activado **Incluir lo que se escribió**.
- **[Inicio de sesión en dos pasos](./two-step-sign-in.md).** Un código de una aplicación de autenticación después de Google, diez códigos de recuperación y, si lo eliges, un navegador recordado durante 30 días.
- Las grabaciones de Speak y las conversaciones con el asistente de IA no están en nada de esto y nunca salen de ZTools.
- Los límites de cada plan están en el [resumen](./index.md#limits-on-each-plan). No hay feed de calendario.
