# KAM-HUB-ASPIRIA
Este es un sistema que permite a un KAM o Account Manager gestionar todo el proceso comercial, desde la planificación de prospectos y cuentas, gestión de datos de clientes, como los status de sus cuentas y proceso de ventas y comercial hasta el cierre, gestión de convenios, seguimiento de campañas en tiempo real vigentes y vencidas, etc.

Sistema cerrado: una instancia por cliente, sin indexación en buscadores y acceso solo con usuarios autorizados.

## Estructura

- `index.html` — aplicación KAM HUB con la identidad ASPIRIA (abrir directamente en el navegador).
- `assets/` — logo y favicon ASPIRIA.
- `ACTIVOS/` — material fuente: prototipo original y Manual de Marca v3 (solo referencia, no se publica).
- `docs/SPRINTS.md` — plan de sprints y diagnóstico del prototipo.
- `canje/` — validador de beneficios para los vendedores de las marcas (AUNA): página propia, liviana, que no carga el KAM HUB (`canje/index.html`) y capa de datos compartida con el KAM HUB (`canje/vdb.js`).
- `netlify.toml` — despliegue: publica solo `index.html`, `assets/` y `canje/` en `dist/`, con `robots.txt` y cabeceras `noindex`.

## Clientes (programas)

Un mismo sistema atiende a varios clientes (Tarjeta SIP, PowerPay, Cálidda…). Después del login, cada usuario elige su programa en un selector que **solo muestra los clientes a los que tiene acceso**. Los datos de cada cliente (comercios, CRM, campañas, PDV y archivos) se guardan por separado y nunca se mezclan.

- Los clientes viven en la constante `CLIENTS` de `index.html`. Hoy solo **Tarjeta SIP** está habilitado (`on:true`); PowerPay y Cálidda aparecen como «Próximamente» para los administradores.
- Cada usuario tiene `clients`: una lista de clientes (`["sip"]`) o `"*"` para los administradores de ASPIRIA.
- Para habilitar un cliente nuevo: su logo en `assets/clients/` (versión para fondo claro y versión blanca para el sidebar), `on:true` y agregarlo a los usuarios que trabajan con él.
- Logo de Tarjeta SIP tomado de sip.pe; la versión para fondo claro (`sip.svg`) usa sus colores de marca (#1B1B1D y #00B1FF).

## Accesos

El login tiene dos pestañas: **Cliente** y **Operador** (KAM y administradores). Los usuarios autorizados (rol, cartera y clientes) viven en la constante `USERS` de `index.html`; KAM y administradores ingresan **con Google** (pestaña Operador, correo verificado); el **cliente** ingresa con usuario y contraseña creados por ASPIRIA (pestaña Cliente, solo lectura). Solo entran las cuentas de esa lista; no hay contraseñas en el código.

| Usuario | Pestaña | Rol | Clientes | Qué ve |
|---|---|---|---|---|
| `luis.saenz@aspiriateam.com` · `stefano.agurto@aspiriateam.com` | Operador | Admin | Todos | Todo, consolidado, y gestiona todo (panel Admin incluido) |
| `patricia.valdivia@aspiriateam.com` (Juliaca; desde el 17-dic-2026 reemplaza a Brian Huaquipaco, que antes reemplazó a Oscar Cano: ambas carteras pasan a Patricia vía `KAM_RELEVOS`) | Operador | KAM | Tarjeta SIP | Solo su cartera: Mi día, CRM, campañas, PDV, Biblioteca, dashboards y exportables |
| `rommel.oriundo@aspiriateam.com` (Ayacucho; desde el 18-dic-2026 reemplaza a Francisco Huamantinco: su cartera pasa a Rommel vía `KAM_RELEVOS`) | Operador | KAM | Tarjeta SIP | Solo su cartera: Mi día, CRM, campañas, PDV, Biblioteca, dashboards y exportables |

Sin acceso desde el 17-dic-2026: Francisco Huamantinco (su cartera de Ayacucho pasó a Rommel Oriundo el 18-dic) y Brian Huaquipaco (su cartera pasó a Patricia Valdivia). Si un KAM sale sin reemplazo, su zona se anota en `KAM_PENDIENTE` para que sus marcas sigan en esa zona.

Pestaña **Cliente**: el cliente escribe solo su **usuario** (ej. `gestionsip`) y la app completa `@aspiriateam.com`. Usuario actual: `gestionsip` → `gestionsip@aspiriateam.com` (Tarjeta SIP, solo lectura). Para crear otro: (1) agregarlo a `USERS` con `role:"cliente"` y su lista `clients`, y publicar; (2) crearlo en la consola de Firebase → Authentication → Usuarios → Agregar usuario (usuario@aspiriateam.com + contraseña); (3) que un administrador entre una vez. Si olvida la contraseña, se restablece desde la consola (el buzón no existe).

Las vistas por rol están en `NAV_ROLES`; las acciones de edición bloqueadas para el cliente, en `RO_FNS`.

**Alta de un usuario:** (1) agregarlo a `USERS` y publicar; (2) que un administrador entre una vez al sistema (publica los accesos en Firestore). El usuario entra con su cuenta de Google; no hay que crearlo en la consola.

## Datos

La instancia arranca **vacía** (`DEMO_MODE=false` en `index.html`): sin comercios, CRM ni campañas de demostración. Si un navegador tenía guardada la demo anterior, se descarta al abrir la app.

- Los KAM disponibles (asignación, filtros, desempeño) salen de los usuarios con rol `kam` en `USERS`; el campo `kam` es el nombre de su cartera.
- Los capacitadores se agregan en **Panel Admin**.
- Para una instancia de demostración, poner `DEMO_MODE=true`: vuelven los datos inventados y el botón «Restaurar datos demo».
- Los datos se guardan en **Firestore** (proyecto `kam-hub-d7c9a`) y se sincronizan en vivo entre dispositivos y usuarios. Con mala señal se sigue trabajando y se sincroniza al volver la conexión.
- Los PDF de convenios y adendas y los logos y fotos del banco se guardan en **Firestore** partidos en trozos de ~900 KB (`clients/{cliente}/files/{idConvenio}` y `clients/{cliente}/assets/{idArchivo}`, cada uno con `chunks/{i}`), así no hace falta Firebase Storage ni el plan Blaze. Los descargan el admin y el cliente (todos) y cada KAM (solo su cartera); los KAM y admin suben, editan y eliminan logos y fotos; las reglas lo exigen en el servidor. Los PDF que un navegador tenía guardados de antes se suben solos cuando esa persona vuelve a entrar.
- Capacidad del plan gratuito (Spark): 1 GiB guardado en total y 10 GiB de descarga al mes. Con PDF de 1–2 MB alcanza para cientos de convenios; con el máximo de 10 MB, unos 80.

## Categorías y malla de promociones

- **Categorías y subcategorías oficiales:** las de la pestaña «CATEG. Y SUBCATEGORIAS» de la malla del cliente (`CATEG_DEF` en `index.html`). Se usan en el CRM, en Comercios y en Campañas. El admin añade categorías y subcategorías en **Panel Admin → Categorías y subcategorías** (por programa); el KAM puede escribir una subcategoría nueva con «Otra (especificar)» y el admin la suma a la lista. Los registros con las categorías anteriores (Moda, Tecnología…) no se reescriben: `catOf()` las traduce al leerlas (Moda → Moda y belleza · Ropa; Belleza → Moda y belleza · Bienestar; Automotriz → Viajes y Transportes · Automotriz; las demás → Otros con la categoría anterior como subcategoría).
- **Malla de promociones:** Campañas & Incentivos → Exportar → «Malla de promociones». Excel con las pestañas COMERCIOS, PROMOS y CATEG. Y SUBCATEGORIAS, mismas columnas y colores que la plantilla (`ACTIVOS/ESTRUCTURA MALLA ASPIRIA (1).xlsx`). Entran las campañas vigentes y programadas. Las columnas negras (Slug, Disponibilidad, Info, Descripción) se arman solas desde el título, el cupón y el detalle del legal (`mallaAuto()`); el KAM las ve y corrige en el formulario de la campaña.
- **Fecha de entrega:** la programa el admin en **Panel Admin → Malla de promociones**. Los KAM la ven en Campañas & Incentivos y en Mi día (desde 14 días antes) con los comercios afiliados que aún no tienen campaña.

## Validador de beneficios (AUNA)

Programas con `canje:true` en `CLIENTS` (hoy AUNA). El cliente final pide el beneficio en su app, que le muestra un código y su QR; el vendedor lo valida en el punto de venta.

- **Vendedores:** `…/canje/` (en Netlify: `kamhubaspiria.netlify.app/canje`). Entran con la **clave de su marca** (ej. `POL-7K4M9`) o con el link que la trae puesta (`/canje/#k=CLAVE`); se pide una vez por equipo. Solo ven los puntos de venta de su marca. Registran: código (digitado o escaneado), su nombre, el monto y, opcional, el producto. Se puede instalar como app en PC o celular.
- **Campañas:** en un programa con canje, cada campaña es un beneficio para un segmento (Standard = todos los pacientes, con o sin seguro; Oro, Platino y Diamante = pólizas corporativas; o todos). Al crear una campaña se pueden añadir beneficios para otros segmentos: cada uno se guarda como una campaña aparte, con sus bloques de códigos, y es **cerrada** (un canje por cliente en la vigencia) o **abierta** (un código nuevo en cada canje). Al guardarla se le asignan **bloques completos** de la base (1 por defecto; se pueden sumar más).
- **Validador · Canjes** (menú): reporte de canjes con filtros y Excel (admin, KAM y cliente); **Accesos de marcas**: crear la clave, link, WhatsApp, hoja con QR, clave nueva o desactivar (admin y KAM); **Base de códigos** (admin): la base está hecha de **bloques numerados** (Standard de 100 códigos; Oro, Platino y Diamante de 50). La base inicial es de 220 bloques (15 000 códigos: 80 Standard, 60 Oro, 50 Platino, 30 Diamante). El proveedor del app la carga **una sola vez** completa; al publicar un beneficio solo indica qué bloques usa. Se pueden generar lotes nuevos de bloques, sumar bloques a los beneficios de una marca y exportar la base para el proveedor, completa o de una marca (pestañas BASE DE CÓDIGOS con código, segmento y bloque; BLOQUES; BENEFICIOS con sus bloques, legal, descripción, disponibilidad, categoría, PDV y ciudades; e INSTRUCCIONES); y el Excel de «Códigos canjeados» para que el app los marque como «Canjeado» (cada día o semana).
- **Firestore:** `clients/{c}/bloques/{BLOQUE}` (un registro por bloque, con sus códigos dentro), `canjes/{CÓDIGO}`, `vmarcas/{idComercio}`, `vmeta/pool` (ver `canje/vdb.js` y `firestore.rules`). Código de 8 caracteres: letra del segmento + 3 números del bloque + 4 al azar (ej. `O017K9QZ`). Un código se usa una sola vez: el canje se guarda con el código como identificador y las reglas no dejan crearlo dos veces. Los canjes nunca se borran (solo se anulan) y no se cargan al abrir el KAM HUB: el reporte los consulta por meses.
- **Cuentas de marca:** se crean desde el KAM HUB como usuarios de correo y contraseña de Firebase (`{clave}.{programa}@validador.aspiriateam.com`); no entran al KAM HUB.

## Firebase

- `index.html` trae la configuración web (`FIREBASE_CONFIG`); no es secreta, la seguridad la dan las reglas.
- **Reglas:** `firestore.rules` — pegarlas en la consola → Firestore Database → Reglas → Publicar. Cada usuario solo lee y escribe los clientes de su perfil (`users/{correo}`); el rol cliente es solo lectura; operadores solo con Google verificado y contraseña solo para el rol cliente; los administradores de ASPIRIA están fijos en las reglas.
- Estructura: `clients/{cliente}/{colección}/{id}` (un documento por registro, campo `d` con el JSON), `clients/{cliente}/meta/config` y `users/{correo}`.
- Cartera en el servidor: cada documento lleva su KAM dueño (campo `kam`). Las reglas solo dejan a cada KAM leer, crear, editar y borrar lo suyo (datos, PDF, logos y fotos); admin y cliente ven todo. Tras publicar estas reglas, un administrador debe entrar una vez para completar el campo `kam` en los registros antiguos.
