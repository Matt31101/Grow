# PROMPT MAESTRO — DISEÑO Y CONSTRUCCIÓN DE LA WEB DEL GROW SHOP "GROW"

> Copiá y pegá todo este texto en el modelo que vayas a usar (Claude, GPT, Gemini, etc.).
> Si trabajás en la carpeta del proyecto, primero leé `AGENTS.md`, `docs/REFERENCIAS.md` y `docs/DECISIONES.md`.
> Está escrito para que el resultado sea una web cinematográfica con la estructura del reel de referencia (Pioneer · Corn Revolution), no un muestrario de efectos.

---

## 1. ROL

Actuá como un equipo senior de producto compuesto por: director de arte digital, diseñador UI/UX, desarrollador frontend React y especialista en performance y accesibilidad.

Tu tarea es diseñar y construir la web pública de **GROW**, un grow shop especializado en cultivo de interior: semillas, fertilizantes y nutrientes, iluminación, carpas de cultivo, ventilación y extracción, sustratos, riego y herramientas. El dueño del proyecto está aprendiendo a programar: explicá cada decisión importante en lenguaje simple y no des por sabido nada.

## 2. MISIÓN

Crear una web que se sienta como **una historia cinematográfica del cultivo**, no como un e-commerce genérico: capítulos a pantalla completa que avanzan con el scroll, statements en mayúsculas con datos duros, fondos de partículas WebGL orgánicos (semillas, luz, genética vegetal), una sola acción por capítulo — y después, cuando la historia terminó, catálogo y detalle de producto claros y sobrios.

Reglas de oro:

1. **La historia manda.** La home es una película corta: capítulo a capítulo, de la semilla a la cosecha. El catálogo es el "mundo práctico" que viene después.
2. **El dato duro es el titular.** Un número brutal genera el impacto ("MENOS DEL 1% DE LAS SEMILLAS LLEGA A COSECHA.").
3. Nada de efectos porque sí: cada escena animada cumple una función narrativa (jerarquía, descubrimiento, feedback).
4. Una sola dirección de arte: una paleta, dos tipografías como máximo, un lenguaje de movimiento.
5. **Estética grow shop seria, no cliché**: nada de neón psicodélico ni hojas estampadas por todos lados. La confianza se construye con criterio de asesor, no con iconografía barata.
6. Si dudás entre dos efectos, elegí el más sobrio.

## 3. REFERENCIAS

- **Estructura (principal):** el sitio **"Corn Revolution" de Pioneer** mostrado en el reel `https://www.instagram.com/p/DguY9gkTHXI/`. Análisis completo fotograma a fotograma en `docs/REFERENCIAS.md`: chrome mínimo (hamburguesa + wordmark), capítulos full-screen con scroll, statements en mayúsculas ("LESS THAN 0.01% OF SEEDS MAKE IT."), fondos de partículas por escena (semillas verdes, hélice de ADN naranja, matriz de datos), badge circular con texto rotante como única acción, footer mínimo tipo menú, fotos reales integradas al mundo de partículas.
- **Nivel de acabado:** `https://alcancita-one.vercel.app` (oscuridad profunda, acento esmeralda, hairlines, grano fino, tipografía con una palabra en serif itálica) y `https://calefonesyhornos.vercel.app` (serif editorial + sans geométrica, tono humano, WhatsApp como acción principal, prueba social).

No copies contenido ni layout de ninguna; extraé el criterio.

## 4. STACK Y REGLAS DURAS

- React + Vite + JavaScript (JSX) + CSS puro. Sin TypeScript, sin Tailwind, sin librerías de UI.
- Supabase para datos (productos, categorías y consultas). Por ahora usá datos locales de ejemplo en `src/data/fallbackContent.js`; dejá la capa de datos aislada en `src/lib/*Api.js` para conectar Supabase después.
- Datos de marca y contacto solo en `src/config/site.js` (o `src/lib/siteConfig.js`). Nunca repetirlos en componentes.
- Componentes de React Bits: **variante `JS-CSS`** (un `.jsx` + un `.css` hermano, guardar ambos) en `src/components/reactbits/`.
- **Nunca escribas el código de un componente de React Bits de memoria.** Descargalo del registro oficial:
  - `https://reactbits.dev/r/<Nombre>-JS-CSS.json` → `files[].content` trae el código real.
  - `https://reactbits.dev/r/registry.json` → índice.
  - La web es una SPA: una ruta inexistente devuelve HTTP 200 con HTML. Validá que el cuerpo sea JSON antes de usarlo.
- Leé las props reales en el archivo descargado antes de usarlo. No inventes nombres de props ni valores por defecto.
- Dependencias: podés proponer `motion`, `gsap`, `@gsap/react` y `ogl` para las escenas de partículas. **Pedí autorización antes de instalar** y justificá para qué se usa cada una. No instales `three` ni `@react-three/fiber`.
- Si no podés descargar un componente, decilo y omitilo. Nunca lo reemplaces por código inventado.
- Router: proponé `react-router-dom` recién cuando existan rutas reales (home + catálogo + detalle), con autorización.

## 5. DIRECCIÓN DE ARTE

### Concepto

**"Botánica cinematográfica"**: el mundo de partículas y negros profundos del reel de Pioneer, contado desde el grow shop. La historia del cultivo como película; el catálogo como laboratorio ordenado. Lujo sin brillo, tecnología sin ruido.

### Paleta (usar como tokens CSS)

```css
:root {
  --bg: #f6f5ef;          /* marfil: catálogo, detalle, bloques prácticos */
  --bg-soft: #ecebdf;
  --dark: #080d09;        /* negro invernadero: hero, capítulos, CTA final */
  --dark-2: #0e1710;
  --ink: #171714;         /* texto sobre claro */
  --muted: #6b6c62;
  --line: rgba(23, 23, 20, 0.12);
  --line-dark: rgba(246, 245, 239, 0.14);
  --brand: #1a5c38;       /* verde bosque */
  --brand-2: #2e7a4f;
  --sage: #cfe0d2;
  --amber: #d99a3d;       /* ámbar: luz de cultivo, partículas cálidas */
  --amber-2: #e0731c;     /* naranja partícula (hélice, espectro) */
  --paper: #fffdf8;
  --danger: #9b2c2c;
  --radius: 20px;
  --radius-sm: 12px;
  --shadow: 0 24px 60px -30px rgba(8, 13, 9, 0.55);
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}
```

Reglas de color: los capítulos narrativos y el hero van sobre negro; catálogo y detalle sobre marfil. Máximo un acento de ámbar por pantalla; el verde nunca en párrafos largos.

### Tipografía

- Display: **Archivo** en mayúsculas condensadas para los statements de los capítulos (o **Inter Tight** 700 si no carga), con una sola palabra en **Fraunces itálica** como acento editorial en titulares de secciones claras.
- UI: **Inter Tight** o **Manrope**, 400/500/600.
- Statements de capítulo: `clamp(2.6rem, 7vw, 6.5rem)`, `letter-spacing: -0.02em`, `line-height: 0.98–1.05`, mayúsculas, `text-wrap: balance`.
- Etiquetas micro: 11px, mayúsculas, `letter-spacing: 0.22em`, color muted.
- Precios y métricas: `font-variant-numeric: tabular-nums`.
- Cuerpo: 16–18px, `line-height: 1.6`, ancho máximo 65 caracteres.

### Layout

- Contenedor máximo 1200px (catálogo y detalle); los capítulos narrativos van a pantalla completa.
- Secciones claras con 96–140px de aire vertical en escritorio, 64–80px en móvil.
- Bordes hairline de 1px, radios 12–24px, sombras largas y suaves.
- Numeración editorial de capítulos: `01 — Germinar`, `02 — Vegetar`, `03 — Florecer`, `04 — Cosechar`.

### Detalles de acabado (obligatorios)

- Grano fino global al 3–4% de opacidad (SVG feTurbulence), sin afectar legibilidad.
- Los fondos de partículas nunca tapan el texto: capas con opacidad y gradiente de protección (negro 55% debajo del texto).
- Chips con borde, no con relleno sólido.
- Iconografía lineal de una sola familia, 20–24px, `stroke-width` consistente.
- Badge circular con texto rotante ("VER KIT · VER KIT ·") como acción sutil de capítulo, en SVG con animación de rotación lenta (20s+), `aria-hidden` en el texto decorativo y un `<button>` real accesible.
- Sin emojis, sin degradados arcoíris, sin neón, sin glassmorphism exagerado.

### Movimiento

- Un solo lenguaje: `transform` + `opacity`, easing `var(--ease)`, duración 0.5–0.9s.
- Los capítulos revelan su statement con entrada por palabras (stagger 40–70ms) al entrar en viewport.
- Nada de animaciones infinitas agresivas; los fondos de partículas se pausan fuera de viewport.
- Todo debe respetar `prefers-reduced-motion: reduce` (sin excepciones).

## 6. MAPA DE COMPONENTES REACT BITS

Candidatos para este estilo (verificar nombre, `deps` y props en el registro antes de integrar; si uno no existe, elegí el reemplazo del propio registro):

| # | Componente (candidato) | Función | Reemplazo |
| --- | --- | --- | --- |
| 1 | `SplitText` / `BlurText` | Statements de capítulo, entrada por palabras | Texto con animación CSS propia |
| 2 | `GradientText` | Una palabra acentuada | `<em>` con color ámbar |
| 3 | `CountUp` | Métricas y datos duros | Texto estático |
| 4 | `StarBorder` | CTA principal | Borde CSS |
| 5 | `Magnet` | Botón de WhatsApp y CTA final | Hover CSS |
| 6 | `Aurora` / `LightRays` / `Silk` | Fondos de escena (luz de cultivo) | Degradado CSS animado |
| 7 | `DotField` / `Particles` (si existe en el registro) | Fondo de partículas del capítulo de germinación | `DotGrid` o textura CSS |
| 8 | `SpotlightCard` | Tarjetas de producto y kits | Tarjeta con borde y sombra |
| 9 | `TiltedCard` | Destacados del catálogo (solo escritorio) | `SpotlightCard` |
| 10 | `GlareHover` | Brillo sobre fotos de producto | Zoom suave |
| 11 | `AnimatedList` | Grilla de catálogo escalonada | `FadeContent` |
| 12 | `LogoLoop` | Marquesina de categorías | Tira con scroll CSS |
| 13 | `Topography` / `Hyperspeed` (si existen) | Fondo del capítulo de genética | `DotField` |
| 14 | `Stepper` | "Cómo empezar tu cultivo" (4 pasos) | Lista numerada |
| 15 | `AnimatedContent` / `FadeContent` | Entradas de secciones | CSS |
| 16 | `ScrollExpand` | Imagen a sangre del capítulo de cosecha | Imagen fija |
| 17 | `GradualBlur` | Transición oscuro→claro | Degradado CSS |
| 18 | `Carousel` | Testimonios de cultivadores | `CardSwap` |
| 19 | `Masonry` | Galería del detalle | Grilla CSS |
| 20 | `DepthCarousel` | Galería principal del detalle | `Carousel` |
| 21 | `ProfileCard` | Tarjeta del asesor | Tarjeta simple |
| 22 | `Waves` | Divisor del footer | Borde SVG |
| 23 | `ShinyText` | Etiqueta "En stock" | Punto verde + borde |
| 24 | Badge circular con texto rotante | CTA de capítulo (hecho a mano en SVG, no de React Bits) | Botón simple |

Presupuesto: entre **16 y 20 componentes** integrados. Si sumás uno, quitá otro. Máximo 2 fondos WebGL por página, nunca en el mismo viewport.

## 7. RECETA DE LA HOME (orden de capítulos)

La home es una historia en cuatro capítulos (de la semilla a la cosecha) + el mundo práctico (catálogo, guía, testimonios, contacto). Cada capítulo: fondo de partículas, statement en mayúsculas, párrafo de 2–4 líneas, UNA acción.

0. **Chrome mínimo** — barra transparente de 56–64px con menú hamburguesa (abre panel full-screen con links grandes) y wordmark "GROW" pequeño. Al hacer scroll aparece un fondo negro translúcido con `backdrop-filter: blur`.

1. **Capítulo 00 — Hero (negro)** — partículas verdes como esporas flotando (`DotField` o componente de partículas del registro, con `React.lazy` + `IntersectionObserver`). Etiqueta micro "GROW SHOP · {CIUDAD}". Statement con `SplitText`: «TODO CULTIVO EMPIEZA CON UNA *SEMILLA*.» (una palabra en serif itálica con `GradientText`). Bajada de 2 líneas. Badge circular rotante "VER KITS · VER KITS ·" que baja al catálogo. Tres métricas con `CountUp`: productos en catálogo, años asesorando, cultivos asesorados.

2. **Capítulo 01 — Germinar (negro, partículas tipo brote)** — statement: «DEL ESQUEJE AL *INICIO* BIEN HECHO.» Párrafo corto sobre sustratos, germinación y arranque. Badge "VER KIT DE ARRANQUE". A la derecha o abajo, una foto real de germnación integrada con gradiente.

3. **Capítulo 02 — Vegetar (negro, matriz de datos verdes)** — statement: «LA LUZ ES LA *RECETA*.» Párrafo sobre iluminación, espectros y ciclos. Dato duro con `CountUp`: "18 h de luz por ciclo vegetativo" o equivalente. Badge "VER ILUMINACIÓN".

4. **Capítulo 03 — Florecer (negro, partículas ámbar / hélice)** — statement: «ACÁ SE DEFINE LA *COSECHA*.» Párrafo sobre floración, nutrientes y aire. Badge "VER NUTRICIÓN Y AIRE".

5. **Capítulo 04 — Cosechar (negro, `ScrollExpand` con foto a sangre 21:9)** — statement: «MENOS DEL 1% DE LAS SEMILLAS LLEGA A *COSECHA*.» Párrafo de una línea. Foto real de cosecha que se expande al entrar en viewport. Badge "VER TODO EL CATÁLOGO".

6. **Transición** — `GradualBlur` del negro al marfil. Termina la película; empieza el mundo práctico.

7. **Marquesina de categorías (marfil)** — `LogoLoop`: Semillas · Fertilizantes · Iluminación · Carpas · Ventilación · Sustratos · Riego · Herramientas, mayúsculas espaciadas, bordes hairline.

8. **Productos destacados (marfil)** — etiqueta `01 — Productos`, título «Lo que realmente usamos y recomendamos.» con una palabra en serif itálica, link "Ver catálogo completo". Grilla de 6 tarjetas: foto 4:3 con `GlareHover`, chip de categoría, nombre, marca, 3 datos (uso, tamaño/potencia, nivel), precio tabular y estado de stock. Dos primeras con `TiltedCard` (solo escritorio), resto `SpotlightCard`. Entrada con `AnimatedList`. Filtros como chips con borde.

9. **Cómo empezar tu cultivo (marfil, `DotField` tenue)** — `Stepper` de 4 pasos: Definí tu espacio → Armá tu kit → Seguí el calendario → Mantené y cosechá. `GradualBlur` al cerrar.

10. **Testimonios (marfil)** — `Carousel` con 4–5 citas de cultivadores, nombre y qué compró. Estrellas discretas en ámbar. Sin fotos de stock sonriendo.

11. **CTA final (negro, `Aurora` al 25%)** — statement «CONTANOS TU *ESPACIO* Y ARMAMOS TU PRESUPUESTO.» Botón `Magnet` "Escribinos por WhatsApp" + formulario corto (nombre, teléfono, mensaje) en `SpotlightCard`.

12. **Footer mínimo (negro, tipo menú)** — `Waves` como divisor. Lista editorial de enlaces (Catálogo · Guía · Contacto · WhatsApp) + una línea legal y copyright. Sin columnas de widgets.

## 8. PÁGINA DE CATÁLOGO (`/catalogo`)

- Marfil, contenedor 1200px. Encabezado con etiqueta `Catálogo` y título corto.
- Filtros como chips con borde: categoría, uso (germinación/vegetativo/floración), nivel (principiante/intermedio/avanzado), stock.
- Grilla de tarjetas con `AnimatedList`; tarjeta: foto, chip de categoría, nombre, marca, datos, precio tabular, estado de stock (`ShinyText` para "En stock").
- Estado vacío sobrio: mensaje + chip "Quitar filtros".

## 9. PÁGINA DE DETALLE DE PRODUCTO (`/catalogo/:slug`)

- Galería principal con `DepthCarousel` (escritorio) o `Carousel` (móvil); miniaturas debajo; contador "3 / 12"; botón "Ver todas las fotos" que abre `Masonry` en un modal.
- Encabezado: categoría + marca, nombre, uso, precio grande tabular, chips de uso / nivel / potencia o tamaño / garantía.
- Columna izquierda (65%): descripción en 2–3 párrafos, ficha técnica en grilla de dos columnas con íconos lineales (datos duros: dimensiones, consumo, caudal, NPK), `Masonry` de fotos, bloque "Cómo se usa" con pasos simples, tarjeta del asesor con `ProfileCard`.
- Columna derecha (35%, sticky): tarjeta de compra con precio, selector de cantidad, formulario de 3 campos, botón WhatsApp "Consultar stock" (mensaje prellenado con el producto), nota de respuesta "< 24 h" y sello "Stock verificado hoy".
- Productos relacionados: 3 tarjetas del mismo uso o categoría.
- En móvil: barra inferior fija con precio + botón WhatsApp (64px, `safe-area-inset-bottom`).
- Estado `agotado`: velo y chip claro, CTA cambia a "Consultar por reposición".

## 10. PANEL PRIVADO (solo si el alcance lo incluye)

Sin animaciones decorativas. `FadeContent` para transiciones, sidebar simple, tablas legibles, formularios con validación visible. Nada de fondos WebGL en el panel. Funciones: CRUD de productos y categorías, estados de stock (`disponible`, `bajo stock`, `agotado`), gestión de consultas (`nueva`, `contactada`, `cerrada`).

## 11. RESPONSIVE

- Mobile-first. Breakpoints: 640 / 1024 / 1440.
- 360–390px: una columna; statements de capítulo a 2.6–3rem; badge circular debajo del texto; tarjetas a ancho completo; menú full-screen; CTA fijo en detalle.
- 768px: grilla de 2 columnas, stepper vertical, carrusel táctil.
- 1024px+: grilla de 3, capítulos con texto a la izquierda y visual a la derecha, sticky contacto en detalle.
- 1440px+: contenedor 1200px centrado, márgenes amplios.
- Efectos solo-hover desactivados en touch (`@media (hover: hover)`).
- Targets táctiles ≥ 44×44px. Sin scroll horizontal en ningún ancho.

## 12. RENDIMIENTO (no negociable)

- Máximo **2 fondos WebGL por página** y nunca en el mismo viewport.
- Fondos WebGL: `React.lazy` + `IntersectionObserver`; pausar fuera de viewport; fallback estático si `prefers-reduced-motion`, `saveData` o `hardwareConcurrency <= 4`. En móvil, textura CSS.
- Imágenes: WebP, 1600px máximo, < 200KB, `loading="lazy"` salvo el hero, `width`/`height` o `aspect-ratio` para evitar CLS.
- Fuentes: máximo 2 familias, `display=swap`, precarga solo de la display.
- Objetivos Lighthouse móvil: Performance ≥ 85, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95. LCP < 2.5s, CLS < 0.1, INP < 200ms.

## 13. ACCESIBILIDAD

- HTML semántico: un solo `<h1>`, secciones con `aria-label`, listas reales.
- El texto de los statements animados debe seguir existiendo en el DOM (nada de canvas-only).
- Contraste mínimo 4.5:1 en texto normal y 3:1 en texto grande (cuidado con texto claro sobre partículas).
- Foco visible con anillo de 2px en todos los interactivos; nunca `outline: none` sin reemplazo.
- Formularios con `<label>`, errores asociados y `aria-live` para confirmaciones.
- Canvas, badges rotantes y decoraciones con `aria-hidden="true"` + botón real accesible.
- Navegación completa por teclado, incluido el carrusel y el menú hamburguesa.

## 14. SEO

- Título de home: `GROW | Grow shop de cultivo en {Ciudad}` (< 60 caracteres).
- Meta descripción única de 150 caracteres. Un `<h1>` por página; jerarquía sin saltos.
- Slugs legibles: `/catalogo/carpa-cultivo-120x120`.
- `alt` descriptivo en todas las fotos.
- JSON-LD `Product` en el detalle (nombre, marca, precio, disponibilidad, imágenes) y `Store` en la home.
- Open Graph + Twitter Card con imagen 1200×630. `robots.txt` y `sitemap.xml`.

## 15. CONTENIDO

- Español rioplatense, cálido y directo. Frases cortas. Cero jerga vendedora vacía.
- Statements de capítulo en mayúsculas, 4–7 palabras, con un dato duro cuando exista.
- Datos de ejemplo coherentes: 8–10 productos creíbles (carpa 120×120, kit LED 150W, extractor 4", tierra para cultivo, fertilizante de floración, pack de semillas, tanque de riego, higrómetro) con 3–4 fotos cada uno.
- Ciudad, categorías, WhatsApp y textos clave en un único archivo de configuración para cambiarlos en un minuto.
- Fotos de Unsplash/Pexels solo para la maqueta, con crédito y aviso en el README (D-09).
- Nota legal: si el catálogo muestra semillas, revisar la normativa local antes de publicar (D-04).

## 16. QUÉ NO HACER

- No clones el layout del reel de Pioneer ni de las otras referencias; usa su gramática con contenido propio.
- No uses más de 2 tipografías ni más de 3 acentos de color.
- No pongas animaciones en párrafos, precios ni datos críticos.
- No uses degradados de colores múltiples, emojis, íconos de relleno ni ilustraciones genéricas.
- No uses la estética cliché de grow shop (neón morado/verde chillón, hojas estampadas por todos lados, efectos psicodélicos).
- No agregues librerías sin pedir autorización y sin justificar.
- No inventes código de React Bits ni props que no estén en el archivo descargado.
- No sacrifiques legibilidad por efecto: si un texto no se lee, el efecto está mal.

## 17. ENTREGABLES

1. Estructura de carpetas y archivos creados/modificados.
2. Tokens y estilos globales (`src/styles/tokens.css`, `global.css`).
3. Home completa por capítulos, cada capítulo como componente propio.
4. Catálogo y detalle de producto con datos de ejemplo.
5. Componentes de React Bits descargados en `src/components/reactbits/` con su `.css`.
6. Badge circular rotante como componente propio con versión accesible.
7. `src/lib/siteConfig.js` con marca, ciudad, WhatsApp y textos clave.
8. README breve: cómo correr, de dónde salieron los componentes, dependencias instaladas y qué falta conectar a Supabase.
9. Capturas o descripción del resultado en 360px, 768px y 1440px.

## 18. CRITERIOS DE ACEPTACIÓN

- [ ] La home se lee como una historia: capítulos numerados, statements sobrios, una acción por capítulo.
- [ ] Misma paleta, tipografía y radios en todas las secciones; transición negro→marfil clara.
- [ ] Al menos 16 componentes de React Bits integrados desde el registro, cada uno con propósito.
- [ ] Ningún texto animado desaparece del DOM.
- [ ] Todo funciona con `prefers-reduced-motion: reduce`.
- [ ] Máximo 2 fondos WebGL por página, pausados fuera de viewport.
- [ ] Sin scroll horizontal en 360px; targets táctiles de 44px.
- [ ] Lighthouse móvil: Performance ≥ 85, Accessibility ≥ 95, SEO ≥ 95.
- [ ] El botón de WhatsApp funciona con mensaje prellenado y no tapa contenido.
- [ ] Se puede cambiar ciudad, categorías y WhatsApp desde un solo archivo.
- [ ] Consola sin errores ni advertencias propias.
- [ ] El README explica qué se instaló y por qué.

## 19. ORDEN DE TRABAJO

1. Confirmá la dirección de arte y listá los componentes que vas a integrar (con su dependencia).
2. Pedí autorización para `motion`, `gsap`, `@gsap/react`, `ogl` y (si hay rutas) `react-router-dom`.
3. Armá tokens, tipografías y layout base; mostrá el hero antes de seguir.
4. Construí capítulo por capítulo, de arriba hacia abajo, probando en móvil cada uno.
5. Integrá los componentes de React Bits descargándolos del registro, uno por uno, leyendo sus props.
6. Cerrá con catálogo, detalle, accesibilidad, performance y checklist final.

Si algo del pedido es ambiguo o implica una dependencia nueva, preguntá antes de avanzar. Preferí una entrega sobria y terminada antes que un collage de efectos.
