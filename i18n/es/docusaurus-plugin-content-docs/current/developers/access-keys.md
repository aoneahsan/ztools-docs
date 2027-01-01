---
id: access-keys
title: "Claves de acceso de ZTools"
description: "Crea una clave de acceso para la API de ZTools, elige qué puede leer, cambiar o eliminar, y después muéstrala, reemplázala o elimínala. Una clave solo llega a tus propios datos de ZTools."
sidebar_label: "Claves de acceso"
sidebar_position: 1
topics: [developers, api, access-keys]
last_update:
  date: 2026-11-21
  author: The ZTools team
---

# Claves de acceso

**Una clave de acceso permite que un script, una hoja de cálculo o tu propia aplicación use la [API de ZTools](./api.md) en tu nombre, solo con lo que marques.** Las claves tienen este aspecto: `zt_pat_…`. Se crean en **Cuenta**, luego [**Otras aplicaciones**](https://ztools.zaions.com/account/other-apps), en **Claves de acceso**.

## Crear una clave {#making-a-key}

1. Abre **Otras aplicaciones** y elige **Crear una clave**.
2. Ponle el nombre del lugar donde se usa, como “Escaneos QR a mi hoja”, para saber después cuál eliminar.
3. Marca qué puede hacer. Cada parte de tus datos de ZTools (Favoritos, Ajustes guardados, Historial y etiquetas, Colecciones, Flujos de trabajo, Códigos QR dinámicos, Sitios en seguimiento, Preferencias, Notificaciones) tiene una casilla **Leer**, una **Cambiar** y una **Eliminar**. Las preferencias no se pueden eliminar, así que esa parte no tiene la casilla Eliminar.
4. Marca **Leer elementos compartidos y de equipo** si la clave necesita tus equipos, espacios de trabajo, enlaces y documentos compartidos o tu contenido público. Son de solo lectura, marques lo que marques.
5. Elige cuándo vence: 30, 90 o 365 días, o **Nunca**.
6. Elige **Crear la clave** y cópiala.

Además, toda clave puede leer tu plan, sus límites y el uso de hoy, sin ninguna casilla.

**Nunca es solo para una clave que lee.** Una clave que cambia o elimina cosas vence después de 30, 90 o 365 días. La API rechaza una clave con permiso para hacer cambios y sin fecha de vencimiento.

## A qué llega cada casilla {#what-each-tick-reaches}

| Parte | Qué abarca | Las direcciones de la API |
|---|---|---|
| Favoritos | Herramientas que guardaste con el corazón | `/favorites` |
| Ajustes guardados | Ajustes de herramientas que guardaste con un nombre | `/presets` |
| Historial y etiquetas | Lo que ejecutaste, con tus notas, fijados y etiquetas | `/history`, `/history_tags` |
| Colecciones | Herramientas que agrupaste para un tipo de tarea | `/collections` |
| Flujos de trabajo | Cadenas de herramientas que creaste y cuántas veces se ejecutaron | `/workflows` |
| Códigos QR dinámicos | Tus códigos, a dónde apuntan y sus escaneos | `/qr_codes`, `/qr_scans` (los escaneos, solo lectura) |
| Sitios en seguimiento | Sitios donde cuentas las visitas de bots de IA | `/tracked_sites` |
| Preferencias | Configuración de tema, idioma, accesibilidad y notificaciones | `/preferences` |
| Notificaciones | Tu bandeja de entrada: leerla, marcarla como leída, vaciarla | `/notifications` |
| Leer elementos de equipo y compartidos | Equipos, miembros, espacios de trabajo, enlaces y documentos compartidos, comentarios, reseñas, votos, el blog | [Compartido, solo lectura](./api.md#shared-read-only) |

En la API, estas casillas son alcances como `presets:read`, `presets:write` y `presets:delete`, y `shared:read` para los elementos compartidos. Una solicitud fuera de ellos recibe `403` con el alcance que necesitaba.

## Volver a mostrar una clave {#showing-a-key-again}

ZTools muestra la clave una vez, al crearla. Puedes volver a mostrarla durante los 10 minutos siguientes a iniciar sesión: elige **Mostrar la clave** en su fila. Si iniciaste sesión hace más tiempo, la fila dice **Vuelve a iniciar sesión para mostrarla**. Inicia sesión con Google otra vez (y escribe el código de tu aplicación de autenticación si el [inicio de sesión en dos pasos](./two-step-sign-in.md) está activado), y regresarás directo a la misma fila.

Nadie del equipo de ZTools puede ver una clave. La administración solo muestra el nombre de la clave y sus primeros caracteres.

## Reemplazar una clave {#replacing-a-key}

Elige **Reemplazar** y pulsa otra vez. ZTools crea una clave nueva con el mismo nombre y las mismas casillas, y la anterior sigue funcionando durante 24 horas, así que tu script tiene un día para cambiar. Si la clave anterior tenía fecha de vencimiento, la nueva vence 90 días después del reemplazo; una clave **Nunca** se reemplaza por otra que no vence nunca. La fila anterior dice **Reemplazada · funciona hasta** esa hora. Te enviamos un correo cuando se reemplaza una clave.

## Eliminar una clave {#removing-a-key}

Elige **Eliminar** y pulsa otra vez. Deja de funcionar de inmediato. La siguiente solicitud que la use recibe `401`.

## Comprobar qué puede hacer una clave {#checking-what-a-key-can-do}

Pregúntale a la API. `GET /token` responde con el tipo de credencial, el id de tu cuenta y los alcances que tiene:

```bash
curl https://luzmtjynzrxwqwzlswjq.supabase.co/functions/v1/api/v1/token \
  -H "Authorization: Bearer $ZTOOLS_KEY"
```

```json
{
  "data": {
    "kind": "pat",
    "user_id": "6f1c2a7e-0b3d-4c55-9a1e-2f8d7c4b9e10",
    "client_id": null,
    "scopes": ["account:read", "qr_codes:read", "qr_codes:write"]
  }
}
```

Cada fila de Otras aplicaciones también muestra cuándo se creó la clave, cuándo se usó por última vez y cuándo vence.

## Cuántas puedes tener {#how-many-you-can-have}

Gratis permite 5 claves. ZTools Pro, Growth Pro y Growth Pro Team permiten 25; Growth Ultimate y Growth Ultimate Team permiten 50. Cuando llegues al límite, elimina una clave o [mira los planes con más espacio](https://ztools.zaions.com/growth/pricing). Todos los límites están en el [resumen](./index.md#limits-on-each-plan).

No pongas una clave en código que compartas ni en un repositorio público. Quien la tenga puede hacer todo lo que marcaste para ella hasta que la elimines.
