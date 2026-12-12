# DECISIONES.md — Registro de decisiones

Formato: `D-NN · fecha · decisión · motivo`. Agregar, nunca borrar.

## Decisiones activas

- **D-01 · 2026-12-11 · Stack fijado:** React 19 + Vite + JavaScript + CSS puro + Supabase. Sin TypeScript ni Tailwind. Igual que ompt-maestro y barberia-web para reutilizar todo lo aprendido.
- **D-02 · 2026-12-11 · Marca de trabajo "GROW".** Nombre, ciudad y contacto definitivos quedan como placeholders en `siteConfig` hasta definición del negocio.
- **D-03 · 2026-12-11 · Moneda y precios pendientes.** Formateo centralizado en `src/lib/format.js`; no hardcodear precios en JSX.
- **D-04 · 2026-12-11 · Nota legal sobre semillas:** si el catálogo muestra semillas, revisar la normativa local antes de publicar; ajustar redacción del sitio.
- **D-05 · 2026-12-11 · Estructura de la web = reel de referencia (Pioneer · Corn Revolution):** home cinematográfica por capítulos con statements y fondos de partículas; catálogo y detalle en base clara. Análisis completo en `docs/REFERENCIAS.md`.
- **D-06 · 2026-12-11 · Venta por WhatsApp:** sin carrito ni pagos en la primera versión. El CTA principal consulta stock y asesora por WhatsApp con mensaje prellenado.
- **D-07 · 2026-12-11 · React Bits variante `JS-CSS`, solo desde el registro oficial.** Nunca de memoria. Dependencias WebGL (ogl/three) requieren autorización previa y justificación por componente.
- **D-08 · 2026-12-11 · Estética sobria:** prohibido el cliché grow shop (neón psicodélico, hojas estampadas como decoración). Criterio: editorial botánico técnico.
- **D-09 · 2026-12-11 · Fotos de maqueta de Unsplash/Pexels con crédito; reemplazar por fotos reales de productos antes de publicar.**
- **D-10 · 2026-12-11 · Datos en modo demo:** `src/data/fallbackContent.js` mantiene la web pública usable sin Supabase; el admin nunca simula datos.
- **D-12 · 2026-12-11 · Partículas con React Bits `Particles` (variante JS-CSS, `dependencies: []`), no con `ogl`/`gsap`:** menos peso y cero dependencias nuevas. `SplitText` descartado por exigir gsap; el reveal por palabras es propio (`StatementReveal`). Máximo 2 fondos animados por página (hero y florecer; germinar/vegetar usan gradientes estáticos).
- **D-13 · 2026-12-11 · `ScrollExpand` con placeholder SVG** (gradiente verde/ámbar 21:9 en data URI) hasta tener fotos reales de cosecha (relacionada con D-09).
- **D-14 · 2026-12-11 · `ScrollExpand` en modo `useWindowScroll`:** el scrub ocurre con el scroll de la página (el modo interno requiere altura explícita del contenedor y anida scroll).
- **D-15 · 2026-12-11 · `alphaParticles` de `Particles` desactivado:** con el tema oscuro dejó las partículas casi invisibles; sin él se ven correctas.
- **D-16 · 2026-12-12 · `react-router-dom` instalado (rutas reales: `/` y `/catalogo`):** `CatalogoPage` en lazy load; las pages no importan Supabase. Cambios de rutas en Header/Footer/badges con `Link`.
- **D-17 · 2026-12-12 · Galería, lightbox y tarjeta de asesor hechos a mano:** `DepthCarousel`/`Masonry`/`ProfileCard` del registro exigen `gsap` o `hugeicons`; se reemplazan por componentes propios sin dependencias (galería con miniaturas + contador, lightbox accesible, asesor simple). Los React Bits se reservan para piezas sin dependencias.
- **D-18 · 2026-12-12 · `@supabase/supabase-js` instalado** para la capa de datos (`supabaseClient.js`); sin librerías extra (sin data-fetching frameworks).
- **D-19 · 2026-12-12 · Proyecto Supabase `grow-cultivo` (`bqyntbaojgrfxoafivsr`, sa-east-1)** creado vía MCP tras pausar el prototipo inmobiliario (sus datos quedan conservados). RLS desde el nacimiento; seed con el catálogo de maqueta; `productsApi` async con fallback local (D-10) y `inquiriesApi` que guarda consultas forzando `status='nueva'` en la base.
- **D-20 · 2026-12-12 · `three` instalado para el Lanyard (React Bits):** credencial 3D del club GROW en la home (chunk lazy de ~26 KB + vendor; carga solo cuando la sección entra al viewport con `useInView`). Caras generadas en runtime con canvas (`lib/credentialArt.js`, data URI PNG).
- **D-21 · 2026-12-12 · PlantScene con scroll-driven animations de CSS** (`view-timeline` + `animation-range`, sin JS de scroll): la planta se construye por etapas (raíces → tallo → hojas → cogollo) reemplazando los SceneChapters 01–03. Fallback estático completo para navegadores sin soporte y `prefers-reduced-motion`. Regla de SVG: las animaciones CSS transform van en un `<g>` interno; el `<g>` externo conserva el transform de atributo (CSS transform sobrescribe el atributo).
- **D-22 · 2026-12-12 · Paleta unificada en tokens:** `--amber-ink` (ámbar legible sobre claro, reemplaza `#8a5a14` en 3 archivos) y `--dark-3` (hover de botones oscuros). Auditoría: sin hex fuera de `tokens.css` salvo los componentes de React Bits.
- **D-23 · 2026-12-12 · Fondo global de la home:** PlantScene eliminada a pedido del dueño; la home usa un fondo fijo con la foto de hojas del cliente + partículas (una sola instancia WebGL) visibles en todas las secciones. `overflow-x: clip` en body (el `hidden` rompe `position: sticky`).
- **D-24 · 2026-12-12 · Fotos reales del cliente en la home:** 3 AVIF asignados por función — fondo global (`plants-dark`), imagen expandible de cosecha (`leaf-reflection`, primer reemplazo del placeholder D-09) y fondo del Lanyard (`plant-closeup`). Lanyard con contenedor retrato y `breeze=0.15` para que cuelgue centrado.
