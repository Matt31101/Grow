# Etapa 04 — Detalle de producto

## Objetivo de la etapa

Página `/catalogo/:slug` completa: galería con contador y lightbox, ficha técnica, columna sticky de compra con WhatsApp prellenado por producto, "Cómo se usa", tarjeta de asesor y productos relacionados. Estados `agotado` y "no encontrado" resueltos.

## Alcance

**Incluye:**
- Ruta `/catalogo/:slug` (lazy) + `ScrollToTop` al cambiar de ruta.
- `ProductGallery`: imagen principal 4:3, 3 miniaturas por producto (placeholders con variantes), contador "n / 3" y botón "Ver todas las fotos" que abre `Lightbox`.
- `Lightbox`: overlay con la grilla de fotos, Escape y click fuera cierran, foco inicial en cerrar.
- `PurchaseCard` (sticky en escritorio): precio tabular, selector de cantidad (1–10), formulario de 3 campos (nombre, teléfono, mensaje), botón WhatsApp con mensaje prellenado que incluye producto y cantidad, nota de respuesta "< 24 h" y sello "Stock verificado hoy".
- Estado `agotado`: velo en la galería, chip claro y CTA cambia a "Consultar por reposición".
- Bloque "Cómo se usa" con 3 pasos según el uso del producto; ficha técnica en grilla de 2 columnas.
- `AdvisorCard` simple: asesor de cultivo con nota de respuesta.
- Productos relacionados (3) con `relatedProducts`.
- En móvil: barra inferior fija con precio + WhatsApp (64px, `safe-area-inset-bottom`); la tarjeta de compra pasa al final.

**No incluye:** consultas en Supabase (etapa-05; el formulario hoy arma el mensaje de WhatsApp), DepthCarousel/Masonry de React Bits (piden gsap/hugeicons → reemplazo propio, D-17).

## Criterios de aceptación

- [ ] Recarga directa de `/catalogo/carpa-cultivo-120x120` funciona y muestra el producto.
- [ ] Slug inexistente muestra estado "no encontrado" con link al catálogo.
- [ ] Galería: miniaturas cambian la principal; contador correcto; lightbox abre/cierra con Escape y click fuera.
- [ ] WhatsApp abre con mensaje prellenado que incluye nombre del producto y cantidad.
- [ ] `agotado`: velo + chip + CTA "Consultar por reposición" (ej. tanque de riego).
- [ ] Móvil: barra inferior fija no tapa contenido (padding-bottom compensado); sin scroll horizontal en 360px.
- [ ] `npm run build` OK; consola limpia; D-17 en DECISIONES.md; commit `etapa-04: detalle de producto`.
