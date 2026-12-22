# Pendiente de publicar en Netlify

Regla: **una publicación fuerte por semana.** Cada deploy de producción cuesta 15 créditos (unos 20 al mes con 300 créditos).
Durante la semana los cambios se guardan con commit local, sin push. Se revisan en local (`npx http-server . -p 8080 -c-1` → http://localhost:8080).
Este archivo no se publica: Netlify solo sube `index.html` y `assets/`.

## Estado

- **Último publicado en Netlify:** `74ca8bb` (21-dic-2026, 7:09 p. m.)
- **Quién publica:** desde el 14-dic, el sitio `kamhubaspiria` está en la **cuenta personal** de Netlify (mismo enlace). El sitio viejo de la cuenta aspiriateam pasó a `kamhubaspiria-old`, sin créditos hasta el 17-dic.
- **Regla:** solo un sitio con builds activos a la vez. **17-dic: `kamhubaspiria-old` quedó en «Stopped builds»** (Deploys → Deploy settings → Build settings → Build status). Para volver a la cuenta aspiriateam: reactivarlo y hacer el cambio de nombres al revés.
- **Créditos:** cada cuenta Free tiene 300 al mes (unas 20 publicaciones); la de aspiriateam se renueva el 17 de cada mes.

## En GitHub, esperando deploy

| Commit | Fecha | Cambio |
|---|---|---|
| `abfc1fa` | 22-dic-2026 | Biblioteca → Banco: se pueden subir logos editables (AI, EPS, PDF, PSD, CDR) de hasta 30 MB, con el tipo «Logo editable»; se guardan comprimidos sin pérdida y se descargan idénticos. Las fotos PNG/JPG/WEBP pesadas se reducen solas a menos de 5 MB. Las reglas no cambian. |
| `642ba93` | 22-dic-2026 | **Urgente.** La app ya no arranca con la copia vieja guardada en el navegador: espera los datos del servidor (sin señal abre en solo lectura). Evita que un navegador desactualizado reescriba gestiones, como pasó con Juliaca. Panel Admin: «Revisión del CRM» detecta gestiones cuya etapa no coincide con la última de su historial y las restaura (etapa y próxima acción), con respaldo. **Al publicar:** entrar como Admin, Panel Admin → «Revisar y restaurar». |
| `09425ee` | 22-dic-2026 | **Restauración del CRM del 21-dic.** Al entrar un Admin a Tarjeta SIP, la app pide el Excel exportado ese día a las 3:18 p. m. (Descargas → crm_gestiones_sip_afil_2026-12-21.xlsx) y devuelve las gestiones reescritas a las 7:28 p. m. (etapa, próxima acción, redes, locales, direcciones, contacto, categoría) más las acciones registradas después. Descarga un respaldo antes y muestra la lista. Corre una sola vez. |

_Push del 22-dic-2026 (urgente): después de «Published», entrar como Admin a Tarjeta SIP en el equipo que tiene el Excel de las 3:18 p. m. y elegirlo cuando la app lo pida. Las reglas no cambian._

## Solo en local, sin push

| Commit | Fecha | Cambio |
|---|---|---|
| `25bd76e` | 22-dic-2026 | **Protección de datos.** Antes de cambiar o borrar cualquier registro del servidor se guarda su versión anterior (colección «historial»): todo cambio se puede deshacer. Si un guardado va a reescribir más de 30 registros existentes de golpe, se frena: el Admin confirma o cancela, y a un KAM se le recarga la página. Las reglas no cambian. |

## Día de publicación

1. Revisar todo en local.
2. Hacer un solo push de `main`.
3. Netlify → kamhubaspiria → Deploys. Si el último sale Skipped o no arranca: **Trigger deploy → Deploy site** (con la cuenta dueña del equipo).
4. Esperar «Published», abrir la app y recargar con Ctrl + F5.
5. Como Admin en Tarjeta SIP: pulsar «Cargar todo» (trabajo de Stefano) solo una vez y guardar el respaldo `.json` que se descarga.
6. Pasar las filas de este archivo a «Historial» con la fecha de publicación.

## Historial de publicaciones

| Fecha | Último commit publicado | Créditos |
|---|---|---|
| 04-dic-2026 | `fd26e03` | 15 |
| 14-dic-2026 | `87a6c37` (incluye `2a91758` y `fec2a22`) | 15 · cuenta personal |
| 17-dic-2026 | `6352cd1` (incluye `42e4e72`, `a61c52b` y `29ac81d`) | 15 · cuenta personal |
| 18-dic-2026 | `6710f56` (incluye `ebccb23` y `8c6a37b`) | 15 · cuenta personal |
| 21-dic-2026 | `332353c` (incluye `46a6045` y `d22d851`) | 15 · cuenta personal |
| 21-dic-2026 | `74ca8bb` (incluye `58c3341` y `e0a6665`) | 15 · cuenta personal |

_21-dic-2026, después del 2.º deploy: Netlify muestra **240 créditos disponibles** en la cuenta personal (60 usados en el periodo actual)._
