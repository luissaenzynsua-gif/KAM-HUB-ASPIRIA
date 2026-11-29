# KAM-HUB-ASPIRIA
Este es un sistema que permite a un KAM o Account Manager gestionar todo el proceso comercial, desde la planificación de prospectos y cuentas, gestión de datos de clientes, como los status de sus cuentas y proceso de ventas y comercial hasta el cierre, gestión de convenios, seguimiento de campañas en tiempo real vigentes y vencidas, etc.

Sistema cerrado: una instancia por cliente, sin indexación en buscadores y acceso solo con usuarios autorizados.

## Estructura

- `index.html` — aplicación KAM HUB con la identidad ASPIRIA (abrir directamente en el navegador).
- `assets/` — logo y favicon ASPIRIA.
- `ACTIVOS/` — material fuente: prototipo original y Manual de Marca v3 (solo referencia, no se publica).
- `docs/SPRINTS.md` — plan de sprints y diagnóstico del prototipo.
- `netlify.toml` — despliegue: publica solo `index.html` + `assets/` en `dist/`, con `robots.txt` y cabeceras `noindex`.

## Clientes (programas)

Un mismo sistema atiende a varios clientes (Tarjeta SIP, PowerPay, Cálidda…). Después del login, cada usuario elige su programa en un selector que **solo muestra los clientes a los que tiene acceso**. Los datos de cada cliente (comercios, CRM, campañas, PDV y archivos) se guardan por separado y nunca se mezclan.

- Los clientes viven en la constante `CLIENTS` de `index.html`. Hoy solo **Tarjeta SIP** está habilitado (`on:true`); PowerPay y Cálidda aparecen como «Próximamente» para los administradores.
- Cada usuario tiene `clients`: una lista de clientes (`["sip"]`) o `"*"` para los administradores de ASPIRIA.
- Para habilitar un cliente nuevo: su logo en `assets/clients/` (versión para fondo claro y versión blanca para el sidebar), `on:true` y agregarlo a los usuarios que trabajan con él.
- Logo de Tarjeta SIP tomado de sip.pe; la versión para fondo claro (`sip.svg`) usa sus colores de marca (#1B1B1D y #00B1FF).

## Accesos

El login tiene dos pestañas: **Cliente** y **Operador** (KAM y administradores). Los usuarios viven en la constante `USERS` de `index.html` (provisional hasta el backend del Sprint 3; la clave se valida en el navegador).

| Usuario | Pestaña | Rol | Clientes | Qué ve |
|---|---|---|---|---|
| `luis.saenz@aspiriateam.com` · `stefano.agurto@aspiriateam.com` | Operador | Admin | Todos | Todo, consolidado, y gestiona todo (panel Admin incluido) |
| `francisco.huamantinco@aspiriateam.com` (Ayacucho) | Operador | KAM | Tarjeta SIP | Su cartera (Mi día, CRM, campañas…) + dashboard general |
| `oscar.cano@aspiriateam.com` (Juliaca) | Operador | KAM | Tarjeta SIP | Su cartera (Mi día, CRM, campañas…) + dashboard general |

Por ahora no hay usuarios de la pestaña **Cliente** (solo lectura); se agregan en `USERS` con `role:"cliente"` y su lista `clients`.

Las vistas por rol están en `NAV_ROLES`; las acciones de edición bloqueadas para el cliente, en `RO_FNS`.

Clave inicial de todos: `123456789`. Cámbiala en `USERS` antes de entregar la instancia.

## Datos

La instancia arranca **vacía** (`DEMO_MODE=false` en `index.html`): sin comercios, CRM ni campañas de demostración. Si un navegador tenía guardada la demo anterior, se descarta al abrir la app.

- Los KAM disponibles (asignación, filtros, desempeño) salen de los usuarios con rol `kam` en `USERS`; el campo `kam` es el nombre de su cartera.
- Los capacitadores se agregan en **Panel Admin**.
- Para una instancia de demostración, poner `DEMO_MODE=true`: vuelven los datos inventados y el botón «Restaurar datos demo».
- Mientras no exista el backend, los datos viven en el navegador de cada usuario (`localStorage`); no se comparten entre personas.
