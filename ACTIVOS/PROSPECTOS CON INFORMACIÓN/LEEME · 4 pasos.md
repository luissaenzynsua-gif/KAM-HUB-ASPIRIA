# KAM HUB · Trabajo de Stefano para Tarjeta SIP (06-dic-2026)

Todo lo que trabajamos en Juliaca y Ayacucho, listo para cargar en tu KAM HUB de una sola vez. Son 4 pasos y toman unos 5 minutos.

**Antes de empezar:** ¿cambiaste el KAM HUB después del 05-dic? Si es así, no hagas el paso 1. Dale a tu Claude Code la carpeta «solo para tu Claude Code»: arma el `index.html` sobre tu versión. Luego sigue desde el paso 2.

## Paso 1. Cambiar el archivo
En la carpeta del sitio, la que subes a Netlify:
1. Guarda una copia de tu `index.html` actual fuera de esa carpeta, por si quieres volver atrás.
2. Reemplázalo por el `index.html` de esta carpeta.
3. No toques la carpeta `assets/`, que tiene los logos.

## Paso 2. Publicar
Publica en Netlify como siempre.

## Paso 3. Cargar todo (una sola vez)
1. Entra a kamhubaspiria.netlify.app con tu usuario **Admin**.
2. Abre el cliente **Tarjeta SIP**.
3. Abajo a la derecha aparece el aviso «Trabajo de Stefano listo para cargar». Pulsa **Cargar todo** y luego **Sí, cargar**.
4. Se descarga un respaldo del CRM tal como estaba (un archivo `.json`). Guárdalo.
5. Cuando diga «✓ Listo», espera 10 segundos y recarga la página. El aviso ya no vuelve a salir.

## Paso 4. Avisar al cliente
Avisa a Gestión SIP que entre a **CRM → Afiliaciones** y valide los prospectos nuevos. Los de Juliaca son de Brian y los de Ayacucho, de Francisco.

---

## Qué se carga
- **268 prospectos nuevos** con Facebook, Instagram, TikTok, Google Maps y contacto, si el negocio los publica.
- **229 contactos.** Cuando no hay nombre del encargado, el contacto se llama «Canal oficial del negocio»: es el teléfono o correo que el negocio publica. No se inventó ningún nombre.
- **48 gestiones que ya estaban en el CRM**, completadas con redes, Google Maps, contacto y el rubro corregido.
- **9 de ellas pasan a «Perdido»** por criterio: 7 hoteles que no son cadena, un restaurante cerrado temporalmente y otro que solo acepta efectivo. No se borran y el KAM puede reabrirlas.
- La pantalla del CRM trae la columna «Redes y Google», el filtro «Categoría» y el botón WhatsApp/Correo. El botón arma el mensaje pero no envía nada solo.

## Qué cuida la carga
- **No borra nada.**
- **No duplica:** si la misma marca ya está con el mismo KAM, la salta.
- **Respeta a los KAM:** si un KAM cambió algo después del 05-dic, se queda lo que puso el KAM. Tampoco cierra una gestión en la que el KAM ya registró acciones.

## Si algo sale mal
- **El aviso no aparece:** revisa que entraste como Admin y con Tarjeta SIP abierto, y espera unos segundos.
- **Sale un mensaje en rojo:** recarga la página y mándale una captura a Stefano.
- **Quieres volver a la pantalla anterior:** vuelve a subir tu `index.html` antiguo. Lo que ya se cargó se queda en el CRM, y el respaldo del paso 3 tiene el CRM como estaba antes.

## También en esta carpeta
- **Excel `Prospectos Sip Juliaca-Ayacucho FINAL 06-dic-2026.xlsx`:** la lista completa para leer. Incluye los descartados con su motivo y las decisiones tomadas.
- **`Vista previa local (antes y después) · no se conecta.html`:** ábrela con doble clic para ver cómo queda. No se conecta a nada.
- **Recomendación aparte:** quitar todo lo que diga MSI. Está explicada en «solo para tu Claude Code/RECOMENDACION · quitar MSI.md»; lo decides con Stefano.
