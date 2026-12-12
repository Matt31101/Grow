# Plan — etapa 03 catálogo

Orden de implementación:

1. `npm install react-router-dom` (D-16, autorizado por el dueño al arrancar la etapa).
2. Datos: `fallbackContent.js` (categorías + productos + opciones de filtro) y `productsApi.js` (capa de datos pura).
3. `placeholder.js` (imágenes por categoría hasta fotos reales).
4. `ProductCard` + `CatalogoPage` con filtros combinables y estado vacío.
5. Ruteo: `main.jsx` (BrowserRouter) + `App.jsx` (Routes, lazy CatalogoPage).
6. Actualizar Header, MenuOverlay, Footer, RotatingBadge y bloque práctico a `Link`/rutas.
7. Build + verificación manual (navegación, filtros, precios, 360px, consola).
8. Commit `etapa-03` + `MEMORY.md` + `DECISIONES.md` (D-16).

Dependencias nuevas: `react-router-dom` (única).
