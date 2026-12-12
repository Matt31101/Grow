# Etapa 03 — Catálogo

## Objetivo de la etapa

Ruteo básico funcionando (home + /catalogo) y catálogo navegable en marfil: filtros por categoría, uso, nivel y stock, grilla de tarjetas de producto con datos de ejemplo en `fallbackContent.js`. La capa de datos queda aislada en `src/lib/productsApi.js` lista para conectar Supabase.

## Alcance

**Incluye:**
- `react-router-dom` instalado (D-16) con `BrowserRouter`, layout con `Outlet` y `CatalogoPage` en lazy load.
- `src/data/fallbackContent.js` — 8 categorías y 10 productos coherentes con marca, uso, nivel, precio, stock, specs y descripción corta.
- `src/lib/productsApi.js` — funciones puras: `listProducts`, `listCategories`, `filterProducts` (única puerta a datos; cambia a Supabase en etapa-05 sin tocar las páginas).
- `src/lib/placeholder.js` — imagen placeholder SVG (gradiente por categoría, 4:3) hasta tener fotos reales (D-09).
- `src/components/ProductCard` — tarjeta: foto 4:3, chip de categoría, nombre, marca, 3 datos, precio tabular, estado de stock.
- `src/pages/CatalogoPage` — encabezado, filtros como chips con borde (un activo por tipo), grilla, estado vacío con reset.
- Header, Footer, badges y bloque "mundo práctico" apuntando a `/catalogo`.

**No incluye:** página de detalle (etapa-04), GlareHover/reactbits extra, Supabase, tests automáticos.

## Criterios de aceptación

- [ ] Navegación home ↔ /catalogo funciona; recarga directa de /catalogo sirve (dev server SPA ok).
- [ ] Filtros combinan (un activo por tipo) y muestran estado vacío con acción "Quitar filtros".
- [ ] Precios formateados con `formatPrice` (UYU); stock con chip (disponible / bajo stock / agotado).
- [ ] Tarjetas: foto, chip categoría, nombre, marca, 3 datos, precio, stock.
- [ ] `npm run build` OK; consola limpia; sin scroll horizontal en 360px; targets ≥ 44px.
- [ ] D-16 en DECISIONES.md; MEMORY.md actualizado; commit `etapa-03: catalogo`.
