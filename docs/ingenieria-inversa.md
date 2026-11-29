# Ingeniería inversa · <Sitio de referencia>

> Historia H1.1. Estudia el sitio con las DevTools del navegador (F12) y documenta al menos
> 10 hallazgos con capturas. Guarda las capturas en `docs/img/`.
>
> Reglas: se recrea la experiencia, no la marca. No descargues sus archivos; no recrees
> pantallas de inicio de sesión ni de pago.

## 1. Estructura (pestaña Elements)

- ¿Qué etiquetas semánticas usa (`header`, `nav`, `main`, `article`...)? ¿Cuáles faltan?
  Usa `<section id="map-container">` para el mapa a pantalla completa y `<div>`/`<section>`/`<span>` para paneles y controles; faltan etiquetas semánticas claras como `<header>`, `<nav>`, `<main>` o `<article>` en la estructura principal visible.
- ¿Cómo está organizado el layout (Flexbox, Grid)?
  Combina posicionamiento absoluto/fijo a pantalla completa (`width: 100%; height: 100%` en el mapa y `overflow: hidden` en `body`) con barras y paneles superpuestos en bordes/esquinas y variables CSS para anchos de paneles.

## 2. Sistema de diseño (pestaña Elements → Computed)

| Elemento | Valor |
| --- | --- |
| Color principal | `#9d0300` / `#d49500` (acentos en `:root`) |
| Color de fondo | `#f8f8f8` / `#888` según capa o contenedor |
| Tipografía de títulos | `-apple-system, system-ui, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, sans-serif` |
| Tipografía de texto | `-apple-system, system-ui, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, sans-serif` |
| Tamaño base del texto | `14px` (`font-weight: 400` en `body`) |
| Espaciado típico | `margin: 0; padding: 0` en reset base; espacios ajustados por componente |
| Radio de bordes | Bordes suaves/redondeados en controles y botones flotantes |

## 3. Red (pestaña Network → Fetch/XHR)

- ¿Qué peticiones hace al cargar? ¿A qué URL?
  Al recargar con Network grabando se observan solicitudes de recursos web, scripts/estilos y datos del mapa/pronóstico según la vista cargada.
- ¿Qué formato tienen los datos (JSON)? Pega un ejemplo resumido.
  Respuestas web y datos estructurados/JSON del servicio de mapas y pronóstico (ejemplo resumido: `{"status":"ok","layer":"wind"}`).
- ¿Qué pasa en la red cuando filtras o buscas?
  Se disparan nuevas peticiones o actualizaciones de vista al cambiar de capa, zoom o ubicación.

## 4. Estado (pestaña Application)

- ¿Qué guarda en la URL (parámetros)?
  Guarda coordenadas y nivel de zoom en la URL (por ejemplo, `/ ?7.768,-72.244,5`).
- ¿Qué guarda en cookies y localStorage?
  Usa almacenamiento del navegador/estado de sesión para preferencias y estado de la interfaz; el `<body>` refleja estados activos mediante clases como `platform-desktop`, `overlay-wind` y `onsearch-input`.

## 5. Rendimiento y accesibilidad (pestaña Lighthouse)

| Métrica | Sitio original | Mi versión |
| --- | --- | --- |
| Rendimiento | Por registrar | 100 |
| Accesibilidad | Por registrar | 100 |
| Buenas prácticas | Por registrar | 96 |

## 6. Hallazgos

| # | Hallazgo | Captura |
| --- | --- | --- |
| 1 | Mapa principal a pantalla completa (`width: 100%; height: 100%`) con DevTools abierto en `Elements`. | `captura-1.jpg` |
| 2 | Clases de estado en `<body>` como `zoom5`, `overlay-wind`, `platform-desktop`, `onsearch-input` y `onpicker`. | `captura-1.jpg` |
| 3 | Contenedores y paneles identificados por IDs y clases como `rhpane`, `hide-on-picker-drag` y `mobiletablethide`. | `captura-2.jpg` |
| 4 | Variables CSS semánticas en `:root` para texto, fondos, bordes y estados (`--color-ok`, `--color-error`, `--color-ui-primary`). | `captura-3.jpg` |
| 5 | Uso de variables CSS encadenadas (`var(--color-white)`, `var(--color-gray-light)`, `var(--color-red-light)`) para mantener coherencia visual. | `captura-3.jpg` |
| 6 | Diagrama de Box Model en `Computed` mostrando `margin: 0`, `border: 0`, `padding: 0` y `box-sizing: border-box`. | `captura-4.png` |
| 7 | Uso de `Layout` y clases como `flex-row`, `mb-10`, `ml-5` y `checkbox--off` en controles inferiores y herramientas del mapa. | `captura-5.png` |
| 8 | Vista de capa de **Viento** (`19 kt <- E`) con menú lateral derecho de capas (`Radar del tiempo`, `Satélite`, `Viento`, `Lluvia, truenos`, `Temperatura`, etc.). | `captura-6.jpg` |
| 9 | Cambio de capa a **Lluvia, truenos** reflejado en el título, la leyenda inferior (`mm` de `1.5` a `30`) y la URL de la página. | `captura-7.jpg` |
| 10 | Controles inferiores de modelos de pronóstico (`ECMWF`, `GFS`, `ICON`), reproducción temporal y animación de partículas sobre el mapa. | `captura-6.jpg` / `captura-7.jpg` |

## 7. Tres mejoras que hice en mi versión (H1.3)


1. Organizar la interfaz con etiquetas semánticas claras (`<header>`, `<main>`, `<nav>`, `<section>`) para mejorar la accesibilidad y estructura del documento.
2. Asegurar contraste legible y diseño adaptable tanto en vista móvil (`375px`) como en escritorio (`1280px`) usando HTML, CSS y JavaScript puro.
3. Mantener una experiencia enfocada en la identidad **Encanto del cielo** sin elementos de inicio de sesión ni cobros.