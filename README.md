# Mi primera menstruación 🌸

Guía educativa, cercana y responsive para adolescentes, familias y docentes. Explica qué es la primera menstruación, cómo prepararse, opciones de productos, cuidados, mitos y cuándo pedir orientación.

> Contenido educativo; no sustituye la valoración de un profesional de salud.

## Abrir el proyecto

Abre `index.html` en tu navegador. No necesitas instalar dependencias. Para probarlo con un servidor local puedes ejecutar:

```bash
python -m http.server 8080
```

Después visita `http://localhost:8080`. La página y sus ilustraciones están hechas con HTML y CSS; Google Fonts es opcional y requiere conexión a internet.

## Archivos

- `index.html`: contenido y estructura semántica.
- `styles.css`: estilos responsive, ilustraciones y accesibilidad.
- `script.js`: menú móvil y tarjetas interactivas de mitos.
- `assets/favicon.svg`: icono del sitio.
- `render.yaml`: configuración para publicar como sitio estático en Render.

## Accesibilidad

Incluye enlace para saltar al contenido, navegación por teclado, estados accesibles en controles, acordeones nativos, foco visible y respeto a `prefers-reduced-motion`.

## Publicar en Render

Conecta el repositorio a Render como sitio estático. El archivo `render.yaml` define la configuración; no hay paso de build ni dependencias.
