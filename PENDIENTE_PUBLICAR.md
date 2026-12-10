# Pendiente de publicar en Netlify

Regla: **una publicación fuerte por semana.** Cada deploy de producción cuesta 15 créditos (unos 20 al mes con 300 créditos).
Durante la semana los cambios se guardan con commit local, sin push. Se revisan en local (`npx http-server . -p 8080 -c-1` → http://localhost:8080).
Este archivo no se publica: Netlify solo sube `index.html` y `assets/`.

## Estado

- **Publicado hoy en Netlify:** `fd26e03` (04-dic-2026)
- **Motivo de la espera:** desde el 05-dic el equipo de Netlify no tiene créditos para publicar; los deploys salen como Skipped (no cobran)
- **Próxima publicación:** cuando se renueve el ciclo de Netlify o se mejore el plan

## En GitHub, esperando deploy

| Commit | Fecha | Cambio |
|---|---|---|
| `2a91758` | 05-dic | CRM: marca verde/roja de la decisión del cliente, botón para pasar a perdido, redes y locales visibles en escritorio |
| `fec2a22` | 07-dic | CRM: carga de prospectos de Stefano (sin tocar lo de Francisco), mejoras de tabla y mobile |
| `87a6c37` | 10-dic | CRM: opción «Ya está afiliado a SIP» en la decisión del cliente; motivo de rechazo «Es una marca del grupo Intercorp» |

## Solo en local, sin push

| Commit | Fecha | Cambio |
|---|---|---|
| — | — | (se irán agregando aquí) |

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
