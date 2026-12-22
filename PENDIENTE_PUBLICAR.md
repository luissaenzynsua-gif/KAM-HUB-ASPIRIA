# Pendiente de publicar en Netlify

Regla: **una publicación fuerte por semana.** Cada deploy de producción cuesta 15 créditos (unos 20 al mes con 300 créditos).
Durante la semana los cambios se guardan con commit local, sin push. Se revisan en local (`npx http-server . -p 8080 -c-1` → http://localhost:8080).
Este archivo no se publica: Netlify solo sube `index.html` y `assets/`.

## Estado

- **Publicado hoy en Netlify:** `87a6c37` (14-dic-2026)
- **Quién publica:** desde el 14-dic, el sitio `kamhubaspiria` está en la **cuenta personal** de Netlify (mismo enlace). El sitio viejo de la cuenta aspiriateam pasó a `kamhubaspiria-old`, sin créditos hasta el 17-dic.
- **Regla:** solo un sitio con builds activos a la vez. **17-dic: `kamhubaspiria-old` quedó en «Stopped builds»** (Deploys → Deploy settings → Build settings → Build status). Para volver a la cuenta aspiriateam: reactivarlo y hacer el cambio de nombres al revés.
- **Créditos:** cada cuenta Free tiene 300 al mes (unas 20 publicaciones); la de aspiriateam se renueva el 17 de cada mes.

## En GitHub, esperando deploy

| Commit | Fecha | Cambio |
|---|---|---|
| `42e4e72` | 17-dic-2026 | Patricia Valdivia reemplaza a Brian Huaquipaco en Juliaca (recibe toda su cartera); Brian y Francisco Huamantinco ya no entran; Ayacucho queda a nombre de Francisco. |
| `29ac81d` | 17-dic-2026 | Ayacucho con KAM pendiente: los prospectos de Francisco siguen en la zona Ayacucho del CRM (no «Sin zona asignada»). |
| `a61c52b` | 17-dic-2026 | Ayacucho sin KAM: sigue como zona de trabajo y editar sus comercios no los pasa a otro KAM. **Al publicar:** pegar `firestore.rules` en la consola de Firebase y entrar como Admin a Tarjeta SIP. |
| `ebccb23` | 18-dic-2026 | Rommel Oriundo reemplaza a Francisco Huamantinco en Ayacucho (recibe toda su cartera). **Al publicar:** entrar como Admin a Tarjeta SIP (las reglas no cambian). |
| `8c6a37b` | 18-dic-2026 | Sin MSI en todo el sistema; Biblioteca foliada (N°), marca antes que convenio y en orden alfabético; los mensajes a prospectos toman la ciudad de la zona del KAM. |
| `46a6045` | 21-dic-2026 | CRM: contactos adicionales en el prospecto, transacciones mensuales (columna ordenable de mayor a menor) y Excel «Resumen simplificado». Categorías y subcategorías oficiales de la malla en todo el sistema (editables en Admin). Exportable «Malla de promociones» (formato del cliente) con fecha de entrega programada por el admin. **Al publicar:** entrar como Admin a Tarjeta SIP y programar la fecha de entrega en Panel Admin. Las reglas no cambian. |
| `d22d851` | 21-dic-2026 | El cliente también exporta la malla de promociones (Comercial → Exportar), porque no tiene la sección Campañas. |

_Push del 17-dic-2026: después de «Published», pegar las reglas y entrar como Admin a Tarjeta SIP (aplica el relevo y crea el perfil de Patricia)._
_Push del 18-dic-2026: después de «Published», entrar como Admin a Tarjeta SIP (pasa Ayacucho a Rommel y crea su perfil). Las reglas no cambian._
_Push del 21-dic-2026: después de «Published», entrar como Admin a Tarjeta SIP y programar la fecha de entrega de la malla en Panel Admin. Las reglas no cambian._

## Solo en local, sin push

| Commit | Fecha | Cambio |
|---|---|---|
| `58c3341` | 21-dic-2026 | CRM en celular: botón «Filtros» con KAM, provincia, categoría, validación, etapa y acción; barra de etapas (Prospecto, Contactado…) e indicadores visibles. Antes se ocultaban en pantallas pequeñas. |
| `e0a6665` | 21-dic-2026 | CRM en celular: «Registrar acción» pasa a ser el botón verde (actividad comercial) en cada tarjeta y en la ficha del prospecto; «Editar datos» queda como secundario. |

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
