# Pendiente de publicar en Netlify

Regla: **una publicación fuerte por semana.** Cada deploy de producción cuesta 15 créditos (unos 20 al mes con 300 créditos).
Durante la semana los cambios se guardan con commit local, sin push. Se revisan en local (`npx http-server . -p 8080 -c-1` → http://localhost:8080).
Este archivo no se publica: Netlify solo sube `index.html` y `assets/`.

## Estado

- **Último publicado en Netlify:** `332353c` (21-dic-2026)
- **Quién publica:** desde el 14-dic, el sitio `kamhubaspiria` está en la **cuenta personal** de Netlify (mismo enlace). El sitio viejo de la cuenta aspiriateam pasó a `kamhubaspiria-old`, sin créditos hasta el 17-dic.
- **Regla:** solo un sitio con builds activos a la vez. **17-dic: `kamhubaspiria-old` quedó en «Stopped builds»** (Deploys → Deploy settings → Build settings → Build status). Para volver a la cuenta aspiriateam: reactivarlo y hacer el cambio de nombres al revés.
- **Créditos:** cada cuenta Free tiene 300 al mes (unas 20 publicaciones); la de aspiriateam se renueva el 17 de cada mes.

## En GitHub, esperando deploy

| Commit | Fecha | Cambio |
|---|---|---|
| `58c3341` | 21-dic-2026 | CRM en celular: botón «Filtros» con KAM, provincia, categoría, validación, etapa y acción; barra de etapas (Prospecto, Contactado…) e indicadores visibles. Antes se ocultaban en pantallas pequeñas. |
| `e0a6665` | 21-dic-2026 | CRM en celular: «Registrar acción» pasa a ser el botón verde (actividad comercial) en cada tarjeta y en la ficha del prospecto; «Editar datos» queda como secundario. |

_Push del 21-dic-2026 (2.º): después de «Published», recargar con Ctrl + F5. No hay que entrar como Admin ni tocar las reglas._

## Solo en local, sin push

_(Nada por ahora.)_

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
