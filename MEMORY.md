# MEMORY.md

Memoria de trabajo del proyecto. Se actualiza al cerrar cada etapa. No reemplaza a `docs/DECISIONES.md`.

## Estado actual

- **Estado:** producción viva en https://matt31101.github.io/Grow/ + **extras post-deploy (2026-12-12):** fondo global de fotos, credencial 3D, estética editorial unificada, página Contacto.
- **~~PlantScene~~ (D-21 → eliminada en D-23):** la escena scroll de la planta existió pero el dueño la pidió sacar; hoy la home es hero → cosechar (foto enmarcada) → club → mundo práctico, todas sobre el fondo global.
- **Lanyard 3D (D-20):** credencial del club GROW en la home (sección `.club`), con caras dibujadas en runtime (`lib/credentialArt.js`). `three` instalado (D-20); carga lazy con `useInView` — solo cuando la sección entra al viewport.
- **Paleta unificada (D-22) → reemplazada por D-25:** el primer intento mantuvo marfil en catálogo; D-25 llevó todo al oscuro editorial.
- **Fotos reales asignadas (D-24):** 3 AVIF del dueño usados "para cada cosa": `plants-dark.avif` → fondo global de la home; `leaf-reflection.avif` → foto enmarcada del capítulo cosechar (primer reemplazo del placeholder, D-09 parcial); `plant-closeup.avif` → fondo del contenedor del Lanyard. Los AVIF van a `src/assets/` con nombres limpios e importados (Vite resuelve el base path). Lanyard centrado en producción con contenedor retrato (480px, max 440px) y `breeze=0.15`.
- **Fondo global de la home (D-23):** la home entera (hero, cosechar, club, mundo práctico) vive sobre un fondo fijo con la **foto de plantas del cliente** (scrim de legibilidad) + **partículas fijas** encima — una sola instancia de WebGL por página. Secciones transparentes sobre el fondo. El fondo global vive solo en la HomePage (se desmonta en catálogo/detalle, hoy oscuros por D-25).
- **Estética unificada editorial oscura (D-25, 2026-12-12):** a pedido del dueño, se adoptó la dirección de arte del Proyecto Inmobiliaria (https://matt31101.github.io/Proyecto-Inmboliairia/): **todo el sitio es oscuro editorial** (tokens `--bg: #0a0c0b`, texto claro `--ink: #f1eee7`, acento itálico en `--sage: #a9c7b4`, detalles en `--brass: #c9a86a`, tarjetas hairline). Eyebrows con línea previa, chip "Destacado" en latón, foco en latón. `--paper`/`--bg-soft` ahora son tarjetas oscuras. Los catálogo/detalle/admin heredaron el tema por tokens; verificar contraste en nuevos componentes.
- **Página Contacto nueva (`/contacto`):** estilo del Proyecto Inmobiliaria (título serif itálico + canales con hairlines + tarjeta de formulario). Guarda consultas en `inquiries` sin `product_id` (probado E2E). Menú/footer apuntan a `/contacto`. Navigate `*` → `/` para rutas desconocidas.
- **Cosechar simplificado:** se eliminó el ScrollExpand a pedido del dueño ("no me gustó"); el capítulo cierra con el statement + la foto de la hoja enmarcada (hairline) y un caption serif en sage.
- **A11y tras el rediseño (D-26, 2026-12-12):** Lighthouse producción **100/100/100**. Fixes de contraste: verde de marca como texto sobre oscuro → sage (chips de stock, avisos admin, categoría de detalle); texto claro sobre botones verdes → oscuro (CTAs de detalle/contacto/admin, avatar); la tarjeta `agotado` ya no baja su opacidad (su texto quedaba a 3.2:1) — ahora solo se atenúa la foto (`opacity + saturate`). Trampa: el CDN de GitHub Pages puede servir CSS/index viejos al auditor — verificar el DOM en vivo antes de concluir.
- **Fotos de producto del catálogo (D-27, 2026-12-12):** los 10 productos tienen foto real de stock de **Pexels** (licencia libre), guardadas en `src/assets/products/<slug>.jpg` (800×600, 20–130 KB) y conectadas vía `lib/productArt.js`. Cadena: `products.images` de la base → `productArt` → gradiente por categoría. Página de detalle usa la misma foto en la galería. Pendiente: fotos propias del negocio → subir al bucket y poblar `products.images`. Nota: la generación con IA requiere saldo (el plan Go no la cubre). Trampa Pexels: el buscador 403 a curl (extraer URLs vía browser o webfetch); el CDN sí permite curl; queries noindex no tienen JSON-LD.
- **Wallpapers por sección (D-28, 2026-12-12):** a pedido del dueño se quitó la foto enmarcada de la hoja y cada planta que pasó es el **fondo de pantalla de su capítulo**: `plants-dark` → fondo global de la home; `plant-closeup` → wallpaper del capítulo cosechar; `leaf-reflection` → wallpaper de la sección club; `leaves-texture.webp` (adobestock) → fondo del contenedor del Lanyard. Los wallpapers van en un `.chapter__bg` interno con el scrim de protección encima.
- **Deploy:** GitHub Pages (repo `Matt31101/Grow`, creado vía API con las credenciales guardadas del usuario, autorización expresa). `main` = código; `gh-pages` = build (`npm run deploy:pages` hace build con `VITE_SITE_URL` + `VITE_BASE_PATH=/Grow/`, copia `404.html` y `.nojekyll` y pushea). Recarga profunda funciona vía 404.html (GitHub devuelve 404 de estado pero sirve la SPA — igual que barbería).
- **Config:** `vite.config.js` genera `robots.txt` + `sitemap.xml` + canonical/OG desde `VITE_SITE_URL` (plugin `seoFiles`); `manualChunks` separa react/supabase/vendor; router con `basename` desde `BASE_URL`. `netlify.toml` queda como alternativa con redirect SPA y headers de seguridad.
- **QA en producción verificado:** home cinematográfica ✓, `/catalogo` con 10 productos desde Supabase ✓, detalle con ficha y compra ✓, login admin + panel con CRUD en producción ✓ (tras corregir el `AdminGate` fuera del `AuthProvider`, bug solo visible en producción).
- **Lighthouse producción:** Accessibility 100 · Best Practices 100 · SEO 100.
- **SEO:** título + description por ruta (`useDocumentTitle`), JSON-LD `Store` (home) y `Product` (detalle), `robots.txt` con `Disallow: /admin`, `sitemap.xml` estático (dominio placeholder `grow.uy` — D-02), favicon SVG propio. Lighthouse: Accessibility 96 · Best Practices 100 · SEO 100.
- **Pruebas:** `npm test` (node --test) — 15/15 verdes: format, slug, catalogFilter (extraído a `lib/catalogFilter.js`, puro), fallbackContent (slugs únicos, categorías válidas, specs en pares). `slugify` normaliza `×`→`x`.
- **Performance:** chunk principal ~302 KB (auth solo en chunks de admin); catálogo/detalle/admin/contacto en chunks lazy. El chunk de vendor (three) es lazy y carga solo en la sección del club.
- **Admin:** `/admin/login` con usuario `grow.admin.uy@gmail.com` (placeholder de email, D-02) — la contraseña inicial está solo en `app/.env.local` (gitignored); **el dueño debe cambiarla** y actualizar el email cuando lo confirme. Rol `admin` en `app_metadata` asignado por SQL; confirmación de email hecha por SQL.
- **Panel:** `AdminGate` (redirige sin sesión; bloquea sin rol), `AdminLayout` con sidebar, header/footer públicos ocultos en rutas admin. Productos: tabla con stock editable en un click, crear/editar (specs como líneas "Etiqueta: valor" → jsonb), eliminar en dos pasos. Consultas: tarjetas con avance `nueva` → `contactada` → `cerrada`.
- **Verificado E2E:** login correcto, crear producto (aparece 11 en el panel), eliminar en dos pasos (vuelve a 10), cambio de stock persiste, página de consultas con estado vacío, catálogo público usa los mismos datos. Consola limpia.
- **Bundle:** chunk principal de 523 KB (supabase-js + auth en el eager) — advertencia del build; optimizar code-splitting en etapa-07.
- **Supabase:** proyecto `grow-cultivo` (`bqyntbaojgrfxoafivsr`, sa-east-1, D-19). Migraciones `init_schema_rls` + `add_products_highlight` + `seed_catalog` aplicadas vía MCP. La organización quedó al límite de 2 proyectos gratis: el prototipo inmobiliario está pausado (datos conservados).
- **Datos:** el catálogo lee de Supabase (verificado en la pestaña); `productsApi` async con fallback a `fallbackContent.js` si no hay env o falla (D-10). `filterProducts` es puro sobre la lista cargada.
- **Consultas:** el formulario del detalle guarda en `inquiries` con `status='nueva'` forzado por la base (probado E2E) y además abre WhatsApp; si Supabase no está, la consulta no se pierde (abre WhatsApp igual).
- **Seguridad verificada:** anon lee `categories`/`products` activos y no puede leer `inquiries` (401); admin pendiente de login (etapa-06).
- **Rutas:** `/`, `/catalogo` y `/catalogo/:slug` (lazy, con ScrollToTop). Recarga directa y 404 de slug resueltos.
- **Detalle:** galería propia (miniaturas + contador + lightbox accesible), velo y CTA de reposición en `agotado`, ficha técnica 2 columnas, "Cómo se usa" por fase, tarjeta de asesor, relacionados con completado a 3, PurchaseCard sticky (precio, cantidad 1–10, formulario que arma el mensaje de WhatsApp con producto y cantidad, sello "Stock verificado hoy") y barra fija móvil con `safe-area-inset-bottom`.
- **Galería/carousel propios (D-17):** los componentes de React Bits equivalentes piden gsap/hugeicons; los reemplazos no suman dependencias.
- **Consultas:** el formulario de compra hoy arma el mensaje de WhatsApp. La persistencia en Supabase (`inquiries`) llega en etapa-05.
- **Catálogo:** filtros combinables como chips (categoría / uso / nivel / stock, un activo por tipo), grilla de 3→2→1 columnas, estado vacío con "Quitar filtros", contador de resultados, precios en UYU tabulares, chips de stock (En stock con punto verde / Bajo stock ámbar / Agotado punteado).
- **Datos:** `fallbackContent.js` con 8 categorías y 10 productos de maqueta (D-10); capa aislada en `productsApi.js` (`filterProducts`, `findProductBySlug`, `relatedProducts` listos para etapa-04/05).
- **Imágenes:** placeholders SVG por categoría en `lib/placeholder.js` (D-09) — reemplazar por fotos reales.
- **Trampa nueva:** el caché de transformación de Vite puede quedar stale si un edit queda a mitad de estado — reescribir el archivo completo lo invalida.
- **Verificado:** build OK (catálogo en chunk separado 11KB), consola limpia, navegación home↔catálogo, filtros, estado vacío, targets ≥ 44px.
- **Git:** repo inicializado en `grow/`, commit raíz `etapa-01`.
- **Dev server:** corriendo en `http://localhost:5173/`.

## Hechos estables

- Negocio: grow shop de cultivo de interior. Categorías base: semillas, fertilizantes, iluminación, carpas de cultivo, ventilación, sustratos, riego, herramientas.
- Venta: catálogo + asesoramiento por WhatsApp. Sin carrito ni pagos en la primera versión.
- Estados de producto: `disponible`, `bajo stock`, `agotado`.
- Consultas: solicitudes con estados `nueva`, `contactada`, `cerrada`.
- Marca: "GROW" (nombre de trabajo). Ciudad, WhatsApp, email y precios: placeholders en `siteConfig` hasta definición (D-02, D-03).

## Pendientes de negocio

1. Confirmar nombre definitivo, ciudad y contacto (D-02, D-03).
2. Confirmar si vende semillas y bajo qué normativa local; ajustar redacción legal (D-04).
3. Definir moneda y precios.
4. Fotos reales de productos (por ahora placeholders SVG).
5. **Cambiar la contraseña del admin y el email placeholder** (`grow.admin.uy@gmail.com` → email real del dueño). La contraseña inicial vive en `app/.env.local`. Cambiar rol/email exige re-login (trampa conocida).

## Trampas conocidas (aprendidas en proyectos anteriores)

- GitHub Pages: el push de la rama `gh-pages` habilita Pages automáticamente; el CDN de Fastly cachea hasta 10 min — tras un deploy, esperar o hard-reload con `ignoreCache`.
- En GitHub Pages las rutas profundas devuelven **status 404** pero sirven la SPA (404.html = index): funciona en navegadores, `Invoke-WebRequest` tira excepción por el estado. No confundir con una recarga rota.
- El caché de transformación de Vite HMR puede quedar stale tras edits parciales: sintoma de archivos "viejos" servidos aunque el disco esté bien. Fix confiable: reescribir el archivo completo o reiniciar el dev server.
- Cambiar `.env.local` reinicia el server de Vite solo (esperar el reload).
- `window.open` sin gesto de usuario puede ser bloqueado; el formulario de compra abre WhatsApp tras guardar: si el popup no abre, la consulta igual quedó en la base (mensaje aria-live informa).
- `list_tables` reporta conteos aproximados; verificar filas con `execute_sql`.
- Supabase free tier: máximo 2 proyectos por organización; `pause_project` no borra datos.
- El seed falla entero si una columna no existe: revisar el error 42703 y aplicar la migración de esquema antes de re-seedear.
- React Router: `useLocation`/`useAuth` solo dentro del `BrowserRouter`/`AuthProvider` — al refactorizar layouts, verificar quién provee el contexto (el bug del AdminGate en producción salió de ahí).
- `Particles` (React Bits): con `alphaParticles` las partículas quedan casi invisibles sobre fondo oscuro; no usarlo en este tema. Se auto-pausa fuera de viewport (IntersectionObserver + visibilitychange) — no hace falta envolverlo.
- `ScrollExpand`: en modo interno (`useWindowScroll` false) el track colapsa a 0 si el contenedor no tiene altura explícita. Usar `useWindowScroll` (D-14).
- Un espacio normal al final de un `<span>` inline-block colapsa y pega las palabras ("TODOCULTIVO"); usar `&nbsp;` dentro del span.
- `scrollIntoView` con `scroll-behavior: smooth` puede no llegar en capturas: para pruebas usar `document.documentElement.style.scrollBehavior='auto'` + instant.
- Insertar sin `.select()` desde `anon` falla si no hay grant de SELECT en la policy.
- Cambio de rol admin en `app_metadata` exige re-login para refrescar el JWT.
- `Intl.NumberFormat` puede devolver espacio duro; normalizar en tests.
- Rutas con lazy loading requieren redirect SPA en el hosting para recargas directas.
- PowerShell 5 agrega BOM con `Set-Content -Encoding utf8`; usar los tools de escritura del agente.
- reactbits.dev es una SPA: una ruta inventada devuelve HTTP 200 con HTML. Validar que la respuesta sea JSON real antes de usar un componente.
- Los componentes React Bits `JS-CSS` llegan en dos archivos (`.jsx` + `.css` hermano); guardar ambos.

## Próximo paso sugerido

Proyecto cerrado en su primera versión. Pendientes de negocio (ver arriba): cambiar contraseña/email del admin, fotos reales de productos, confirmar nombre/ciudad/contacto y dominio propio (si se compra, mover a Netlify con `netlify.toml` ya listo). Para iterar: nueva etapa con `specs/_plantilla`, deploy con `npm run deploy:pages`.
