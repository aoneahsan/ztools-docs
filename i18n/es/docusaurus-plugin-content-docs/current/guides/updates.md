---
title: "Cómo se mantiene al día ZTools"
description: "Cómo cargan una versión nueva la aplicación web y la de Android de ZTools, qué significa la pantalla de actualización, cuándo es obligatoria una versión y por qué tus borradores están a salvo."
topics: [guide, updates, android, pwa]
sidebar_label: "Cómo se mantiene al día ZTools"
sidebar_position: 8
last_update:
  date: 2026-11-10
---

# Cómo se mantiene al día ZTools

No tienes que hacer nada. ZTools carga las versiones nuevas por sí solo, en un momento que no interrumpa una tarea.

## En la web {#on-the-web}

Un pequeño worker detecta cuándo sale una versión nueva. No guarda nada en caché; su único trabajo es avisarle a la página. La página carga entonces la versión nueva en un momento seguro, para que una pestaña abierta no se quede en una versión vieja.

## En Android {#on-android}

- Una versión nueva de Android llega con la actualización inmediata integrada de Google Play.
- Todo lo demás, como la corrección de una herramienta, llega como una actualización web firmada, por el aire, sin pasar por la tienda.

## Qué significa la pantalla de actualización {#what-the-update-screen-means}

La mayoría de las versiones no necesitan nada de ti. Cuando una versión es obligatoria, ZTools muestra una pantalla de actualización que dice por qué, con un único botón Actualizar ahora. Tócalo y sigue donde estabas.

## ¿Mi trabajo está a salvo? {#is-my-work-safe}

Sí. No se pierde nada de lo que escribiste: los borradores se conservan al actualizar.

Si se corta tu conexión, un aviso cubre la página hasta que vuelvas a estar en línea. Desaparece solo, y no se pierde nada de lo que escribiste. La comprobación de actualizaciones también espera a que haya conexión.

## Qué sigue {#next}

- [Instalar ZTools como aplicación (PWA)](/docs/guides/install-as-app)
- [Instalar la aplicación para Android](/docs/guides/android-app)
- [Historial de cambios](/docs/changelog)
