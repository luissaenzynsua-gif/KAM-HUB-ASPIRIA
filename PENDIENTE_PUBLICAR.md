# Pendiente de publicar en Netlify

Regla: **una publicación fuerte por semana.** Cada deploy de producción cuesta 15 créditos (unos 20 al mes con 300 créditos).
Durante la semana los cambios se guardan con commit local, sin push. Se revisan en local (`npx http-server . -p 8080 -c-1` → http://localhost:8080).
Este archivo no se publica: Netlify solo sube `index.html` y `assets/`.

## Estado

- **Último publicado en Netlify:** `b383c78` (22-dic-2026)
- **Quién publica:** desde el 14-dic, el sitio `kamhubaspiria` está en la **cuenta personal** de Netlify (mismo enlace). El sitio viejo de la cuenta aspiriateam pasó a `kamhubaspiria-old`, sin créditos hasta el 17-dic.
- **Regla:** solo un sitio con builds activos a la vez. **17-dic: `kamhubaspiria-old` quedó en «Stopped builds»** (Deploys → Deploy settings → Build settings → Build status). Para volver a la cuenta aspiriateam: reactivarlo y hacer el cambio de nombres al revés.
- **Créditos:** cada cuenta Free tiene 300 al mes (unas 20 publicaciones); la de aspiriateam se renueva el 17 de cada mes.

## En GitHub, esperando deploy

| Commit | Fecha | Cambio |
|---|---|---|
| `8d201d2` | 22-dic-2026 | Convenios (PDF), logos, fotos y editables hasta **40 MB**. Se guardan comprimidos sin pérdida cuando el formato lo permite y se descarga siempre el archivo original. Las fotos ya no se recomprimen. Las reglas no cambian. |
| `0dd989d` | 22-dic-2026 | Malla de promociones: Descripción y Disponibilidad ya no salen vacías. Un campo de malla borrado en la campaña vuelve a lo automático. «Válido (únicamente) en el local / la barbería» va a Descripción. Si el legal no dice dónde se usa, se pone «Válido en <producto>». Los medios de pago no se cuelan. Probado con Cusi, Frutelli y Hotel Illari Wari, sin cambios en los ejemplos anteriores. |
| `ddd270f` | 22-dic-2026 | **Ortografía:** tildes y errores frecuentes se corrigen al guardar la campaña (título, legal, detalle, malla) y al exportar la malla; las marcas y los links no se tocan. **Revisión de la malla** antes de descargar: vigencia del legal vs la campaña, % del título vs el legal, Info/Descripción/Disponibilidad vacías, slug, RUC y razón social, fecha de entrega. **Slugs únicos** automáticos. **Banco:** descarga de logos en 165×165 (PNG transparente) y fotos en 512×476, 636×400 y 790×790 (JPG), una por una o en ZIP. |
| `a0f5ad1` | 22-dic-2026 | **Puntos de venta y Dashboard:** nuevo estado «Promoción programada» (campaña registrada que aún no empieza); ya no cuenta como «Sin promoción». Filtro y tarjeta nuevos. El PDV marcado en la campaña se reconoce aunque esté escrito con otras mayúsculas, tildes o espacios. |
| `487f17a` | 22-dic-2026 | **Ubicación en todo el Perú:** al registrar prospectos (cada dirección), comercios y puntos de venta se elige Departamento → Provincia (lista oficial INEI, 25 departamentos y 196 provincias); fuera de las ciudades de trabajo el distrito se escribe a mano. La importación por Excel acepta cualquier provincia. El Excel de PDV trae Departamento y Provincia, y la malla toma el departamento real. |

_Push del 22-dic-2026 (archivos 40 MB): después de «Published», recargar con Ctrl + F5. Las reglas no cambian._

_3.er push del 22-dic-2026 (malla, ortografía, medidas del cliente, PDV programados, departamentos del Perú): después de «Published», recargar con Ctrl + F5. Las reglas no cambian._

**4.º push del 22-dic** (`8f1654b`, `0d641ad`, `ceebadf`): después del deploy, recargar con Ctrl + F5 (celular: cerrar y abrir); en Panel Admin revisar que sigan la fecha de entrega de la malla y las categorías agregadas. Las reglas no cambian.

| Commit | Fecha | Cambio |
|---|---|---|
| `8f1654b` | 22-dic-2026 | **Ventana «Restaurar el CRM del 21-dic»:** ya no vuelve a salir (la restauración se aplicó el 22-dic a las 11:28; el respaldo está en Descargas). **Configuración protegida:** se guarda partiendo de la del servidor, así una versión no borra datos que no conoce (aviso de restauración, fecha de la malla, categorías), y una pestaña abierta desde antes de un deploy ya no la reescribe: pide recargar. |
| `0d641ad` | 22-dic-2026 | **Potencial para el cliente (opcional):** Trx y Ventas mensuales aprox. y «Excel prioritario» (Sí/No) en el prospecto, el comercio y la ficha de la campaña. CRM: columna «Potencial / mes» ordenable por Trx o S/, ★ junto a la marca, filtro «Excel prioritario» y, en celular, «Ordenar». Malla PROMOS: columnas verdes Trx prom, Ventas prom y Excel Prioridad (en blanco si no hay dato). APP_VER 20261222.3. |
| `ceebadf` | 22-dic-2026 | **Malla · Alcance:** según la nota del cliente en COMERCIOS: «AYACUCHO», «JULIACA» o «… Y OTROS DPTOS»; «Detalle dptos» = departamentos aparte de la ciudad base (si no hay, la ciudad base). Igual en PROMOS. |

**Push del 26-dic** (`61f6e50`, `d973e35`, `78ba6b8`): después de «Published», recargar con Ctrl + F5 (celular: cerrar y abrir). Las reglas no cambian. Henry Romero entra con Google y elige AUNA.

| Commit | Fecha | Cambio |
|---|---|---|
| `61f6e50` | 22-dic-2026 | **Malla · Descripción y Disponibilidad vacías:** se leen del legal final y no del «Detalle del aliado» (quedaba desactualizado cuando el KAM corregía el legal a mano: Cusi, Frutelli). APP_VER 20261222.4. |
| `d973e35` | 26-dic-2026 | **Malla, logos y AUNA:** las 3 columnas verdes pasan a COMERCIOS (PROMOS vuelve a la plantilla); vuelve la pestaña **TyC** con el legal de cada promoción; casilla «Stock limitado» en el legal; logo 165×165 entero dentro del círculo de la plantilla del cliente; **cliente AUNA habilitado** (empieza vacío, sin cambios en las reglas). APP_VER 20261226.1. |
| `78ba6b8` | 26-dic-2026 | Logo para el cliente con **fondo transparente** (solo se ajusta al círculo). **KAM Henry Romero** (henry.romero@aspiriateam.com) en AUNA, sin zona. |

**Push del 30-dic** (validador AUNA, CRM simple de AUNA, editar y eliminar convenios · APP_VER 20261230.1): antes o justo después del deploy, pegar el `firestore.rules` nuevo en Firebase → Firestore → Reglas → Publicar. Después de «Published», recargar con Ctrl + F5 (celular: cerrar y abrir la app).

| Commit | Fecha | Cambio |
|---|---|---|
| `c89df0c` | 26-dic-2026 | **Usuario cliente AUNA:** gestionauna@aspiriateam.com (solo lectura, programa AUNA). La contraseña se crea a mano en Firebase → Authentication. |
| `1ade148` | 28-dic-2026 | **Validador de beneficios AUNA:** página `/canje` para vendedores (clave de marca, código o QR, nombre, monto, producto); campañas AUNA con segmento y tipo cerrada/abierta y códigos asignados solos; menú «Validador · Canjes» con reporte, accesos de marcas y base de códigos (8 000) con Excel para el proveedor. **Al publicar: pegar las reglas nuevas de `firestore.rules` en Firebase.** |
| `32878e7` | 28-dic-2026 | **Validador · base de códigos:** lote para una marca (códigos nuevos ya asignados a sus campañas), exportar la base de una sola marca, pestaña BENEFICIOS completa (legal, descripción, disponibilidad, categoría, PDV y ciudades) y Excel de «Códigos canjeados» para el proveedor del app. Reglas: el admin puede crear códigos ya asignados (incluido en `firestore.rules`). |
| `402aca9` | 28-dic-2026 | **Validador · accesos:** «Crear acceso» pregunta antes de crear la clave (se puede cancelar) y recuerda que luego se puede desactivar. |
| `8544178` | 28-dic-2026 | **Validador · reporte:** filtros de Categoría y Subcategoría; tablas «Por segmento» y «Por categoría»; el Excel suma columnas Categoría/Subcategoría, pestañas Por segmento, Por categoría y Filtros, y el nombre del archivo indica el segmento y la categoría filtrados. |
| `96db0ed` | 28-dic-2026 | **Validador · segmentos y varios beneficios:** segmentos Standard (todos los pacientes), Oro, Platino y Diamante (pólizas corporativas); base por defecto S 4 500 / O 1 800 / P 1 000 / D 700; legal según segmento. Al crear una campaña, «Añadir otro beneficio para otro segmento» crea una campaña aparte por cada uno, con su promoción, segmento, tipo de uso, legal y códigos. |
| `1879dd7` | 28-dic-2026 | **Validador · base para el proveedor:** INSTRUCCIONES explica los segmentos (Standard / pólizas Oro, Platino, Diamante) y la letra del código; la Descripción de la malla ya no repite la frase del segmento. |
| `1265435` | 28-dic-2026 | ~~Base por bloques~~ **Revertido en `b812641`: no se publica.** |
| `b812641` | 28-dic-2026 | **Validador · códigos por campaña y carga semanal:** se vuelve a la versión de antes de los bloques (cada campaña recibe sus códigos al crearse). Nuevo en Base de códigos: «Carga semanal para el proveedor», que descarga solo los códigos asignados desde la última carga, la registra numerada y permite volver a bajarla. Legal de cerradas: «Beneficio de un solo uso por paciente durante la vigencia. Una vez canjeado, el código deja de ser válido aunque se siga mostrando en el app.» Se quita el Excel de códigos canjeados. Reglas: las mismas de `32878e7` (hay que pegarlas al publicar). |
| `6834b27` | 30-dic-2026 | **AUNA · CRM y campañas simples:** en AUNA (solo ahí) el CRM ya no pide ni muestra redes y seguidores, trx y ventas aprox., tipo de marca (regional o nacional) ni códigos de comercio (POS); queda la cantidad de locales. «Excel prioritario» se llama «Wishlist» (★). Campañas sin incentivos (menú, botón, indicador, filtros y Excel). También sin códigos POS en Puntos de venta, Comercios y sus Excel. Solo se ocultan: los datos guardados se conservan. SIP no cambia. |
| `f546c96` | 30-dic-2026 | **Biblioteca · editar y eliminar convenios (SIP y AUNA):** «Editar» cambia el nombre o el comercio del convenio (admin y KAM; el KAM solo ve sus comercios); al moverlo pide confirmación y pasa con su archivo y vigencia. Una adenda ligada a una campaña no cambia de comercio. «Eliminar» solo para admin, con confirmación (avisa si deja una campaña sin adenda o una renovación sin convenio); borra también su PDF. No hace falta tocar las reglas de Firestore. |

## Solo en local, sin push

| Commit | Fecha | Cambio |
|---|---|---|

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
| 22-dic-2026 | `98aa1b7` (incluye `abfc1fa` y `642ba93`) | 15 · cuenta personal (si Netlify lo publicó) |
| 22-dic-2026 | `b383c78` (incluye `09425ee` y `25bd76e`) | 15 · cuenta personal |

_22-dic-2026: restauración del CRM del 21-dic aplicada por el Admin con el Excel de las 3:18 p. m. Falta la confirmación de Patricia Valdivia._
