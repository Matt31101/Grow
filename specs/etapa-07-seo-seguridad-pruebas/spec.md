# Etapa 07 — SEO, seguridad y pruebas

## Objetivo de la etapa

La web cumple estándares de SEO técnico y calidad: metadata por ruta, datos estructurados, robots/sitemap, favicon, bundle optimizado y suite de pruebas automáticas que pasa.

## Alcance

**Incluye:**
- `useDocumentTitle` — título + meta description por página (home, catálogo, detalle con nombre de producto, admin).
- JSON-LD: `Store` en la home y `Product` (precio, disponibilidad) en el detalle.
- `public/robots.txt` + `public/sitemap.xml` (dominio placeholder en `siteConfig` — regenerar dinámico post-deploy si el catálogo crece).
- `public/favicon.svg` + link en `index.html`.
- Code-splitting: `AuthProvider` deja de estar en el eager bundle (se monta solo en rutas admin) para devolver supabase-js a chunks lazy; objetivo: chunk principal < 320 KB.
- Extracción de `filterProducts` a `lib/catalogFilter.js` (pura) para poder testear sin Vite.
- Tests con `node --test` en `tests/`: `format`, `slug`, `catalogFilter`, `fallbackContent` (slugs únicos, categorías válidas, specs en pares).
- Lighthouse (accesibilidad, SEO, best practices) con puntuación registrada en MEMORY.

**No incluye:** deploy (etapa-08), sitemap dinámico desde la base, analytics.

## Criterios de aceptación

- [ ] Cada página tiene título y description únicos; los statements siguen en el DOM.
- [ ] JSON-LD `Product` visible en el HTML del detalle.
- [ ] `/robots.txt` y `/sitemap.xml` servidos; favicon visible en la pestaña.
- [ ] Chunk principal < 320 KB sin advertencia de build.
- [ ] `npm test` verde; `npm run build` OK; consola limpia.
- [ ] Lighthouse: Accessibility ≥ 95, SEO ≥ 95, Best Practices ≥ 95.
- [ ] commit `etapa-07: seo, pruebas y optimizacion`.
