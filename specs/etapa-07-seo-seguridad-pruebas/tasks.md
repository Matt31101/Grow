# Tasks — etapa 07 seo seguridad pruebas

- [x] `useDocumentTitle` con título + description por página (home, catálogo, detalle por producto)
- [x] JSON-LD `Store` en la home y `Product` (precio, disponibilidad) en el detalle
- [x] `public/robots.txt` (Disallow /admin) + `public/sitemap.xml` estático (dominio placeholder, D-02)
- [x] `public/favicon.svg` (hoja + semilla en paleta) + link en index.html
- [x] Code-splitting: AuthProvider solo en rutas admin (AdminLoginPage/AdminLayout lo proveen) — chunk principal 522 KB → 302 KB, sin advertencia
- [x] `filterProducts` extraído a `lib/catalogFilter.js` (puro, testeable sin Vite); productsApi re-exporta
- [x] Tests `node --test` en `tests/`: format (3), slug (3), catalogFilter (5), fallbackContent (4) — 15/15 verde
- [x] Fix real en `slugify`: normaliza `×` → `x` (los slugs con dimensiones no se rompen desde el admin)
- [x] A11y fixes: `--muted` más oscuro y `--muted-dark` más claro (contraste), h3→h2 en ProductCard, link de foto sin aria-label conflictiva
- [x] Lighthouse: Accessibility 96 · Best Practices 100 · SEO 100
- [x] `npm test` + `npm run build` OK; consola limpia
- [x] commit `etapa-07: seo, pruebas y optimizacion`
