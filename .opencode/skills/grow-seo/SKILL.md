---
name: grow-seo
description: Optimización para buscadores de GROW, títulos, meta descripciones, URLs, datos estructurados, imágenes y sitemap. Usar al crear páginas públicas o publicar productos.
---

# GROW — SEO

## Por página

- Un solo `<h1>` por página; jerarquía sin saltos.
- `useDocumentTitle` (o hook equivalente): título < 60 caracteres, meta description única de ~150.
- Home: `GROW | Grow shop de cultivo en {Ciudad}`.
- Catálogo: `Catálogo | GROW`. Detalle: `{Producto} | GROW`.

## URLs y datos

- Slugs legibles en minúsculas con guiones: `/catalogo/carpa-cultivo-120x120`.
- JSON-LD `Store` en la home (nombre, dirección, contacto) y `Product` en el detalle (nombre, marca, precio, disponibilidad, imágenes).
- Open Graph + Twitter Card con imagen 1200×630 (foto del producto o del hero).

## Contenido técnico

- `alt` descriptivo en todas las fotos (qué es, qué hace, tamaño si aplica).
- Imágenes WebP, máx. 1600px, < 200KB, `loading="lazy"` salvo el hero, `width`/`height` o `aspect-ratio` para evitar CLS.
- `robots.txt` y `sitemap.xml` con las páginas públicas y los slugs de productos.
- Los titulares animados (statements) deben existir como texto en el DOM: nada de canvas-only.
- Máximo 2 fondos WebGL por página y pausados fuera de viewport: afectan el performance y el SEO.
