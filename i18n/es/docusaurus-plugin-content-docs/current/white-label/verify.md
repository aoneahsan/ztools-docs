---
title: "Comprobar una licencia"
description: "Cómo comprobar una licencia de marca blanca de ZTools por su clave o por el dominio donde funciona, qué contiene el archivo público de licencia y por qué un certificado por sí solo no es una prueba."
sidebar_label: "Comprobar una licencia"
sidebar_position: 4
topics: [white-label, verification]
last_update:
  date: 2026-11-13
  author: The ZTools team
---

# Comprobar una licencia

Cualquiera puede comprobar una licencia de ZTools en la [página de verificación](https://ztools.zaions.com/verify-license). La verificación la hace nuestro servicio de licencias, que lee sus registros en el momento en que preguntas.

## Por clave {#by-key}

Pega la clave del certificado. Empieza con `ZTOOLS-WL-`. La respuesta muestra solo datos públicos: a quién se emitió, sus dominios y plataformas, y sus fechas. Nunca muestra un correo, un precio ni una clave privada.

## Por dominio {#by-domain}

Escribe el dominio donde funciona una instalación. El servicio lee el archivo que la instalación publica en:

```text
https://<domain>/.well-known/ztools-white-label-license.json
```

y comprueba la clave que indica. El archivo tiene este aspecto:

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

El PDF del certificado está al lado, en `/.well-known/ztools-white-label-license.pdf`. Agregamos los dos archivos al desplegar; quien compra no tiene que hacerlo.

## Qué significan las respuestas {#what-the-answers-mean}

| Respuesta | Significado |
|---|---|
| Activo | La clave es nuestra y la licencia está vigente. |
| En preparación | Está pagada; la instalación todavía no está en línea. |
| Revocado | La licencia se usó fuera de sus condiciones o en un dominio que no cubre. |
| Otro dominio | El archivo de este dominio indica una licencia para otro dominio. |
| Sin archivo | El dominio no publica ningún archivo de licencia de ZTools. |
| No respondió | No se pudo llegar al dominio. Compruébalo con la clave. |

Un certificado en PDF por sí solo es un registro. La prueba es la comprobación en vivo.
