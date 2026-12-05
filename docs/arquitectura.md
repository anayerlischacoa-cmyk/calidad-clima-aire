# Arquitectura · Encanto del cielo (Screaming Architecture)

La estructura de `src/` está organizada por funcionalidades del dominio meteorológico y de calidad del aire, evitando carpetas genéricas por capa técnica (`controllers`, `models`, `services`, `repositories`).

## Estructura en `src/`

- `src/app/`: composición de la aplicación, servidor y conexión de rutas.
- `src/shared/`: utilidades técnicas compartidas y conexión a PostgreSQL (sin importar funcionalidades).
- `src/ubicaciones/`: gestión de ubicaciones geográficas (`ubicacion.model.ts`, repositorio, rutas, API y vista).
- `src/clima/`: registros meteorológicos (`clima.model.ts`, repositorio, rutas, API y vista).
- `src/calidad-aire/`: mediciones de calidad del aire (`calidad-aire.model.ts`, repositorio, rutas, API y vista).
- `src/alertas/`: alertas ambientales (`alerta.model.ts`, repositorio, rutas, API y vista).
- `src/etiquetas/`: etiquetas y clasificación de ubicaciones (`etiqueta.model.ts`, repositorio, rutas, API y vista).
