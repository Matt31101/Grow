# Etapa 08 — Deploy

## Objetivo de la etapa

La web pública de GROW online en un hosting con recarga directa de rutas funcionando, variables de entorno definidas y QA final.

## Alcance

**Incluye:**
- `vite.config.js` con patrón de barbería: `base` desde `VITE_BASE_PATH`, generación de `robots.txt`/`sitemap.xml` desde `VITE_SITE_URL`, reemplazo de `__SITE_URL__` en index.html, `404.html` para SPA en GitHub Pages, `manualChunks` (react / supabase / vendor).
- Router con `basename` desde `BASE_URL` (subruta de GitHub Pages).
- Sitemap dinámico con las rutas públicas (home + catálogo).
- Elección de hosting y deployment (GitHub Pages con repo del dueño, o Netlify con dominio propio).
- QA final en producción: recarga profunda, login admin, catálogo/detalle contra Supabase, Lighthouse.

**No incluye:** fotos reales (cuando el cliente las mande), dominio propio comprado (pendiente D-02).

## Criterios de aceptación

- [ ] Web pública online y navegable con recarga directa en rutas profundas.
- [ ] Admin funcional en producción (login + CRUD + consultas contra Supabase).
- [ ] robots/sitemap con el dominio final; Lighthouse sin regresiones.
- [ ] MEMORY.md actualizado; commit `etapa-08: deploy`.
