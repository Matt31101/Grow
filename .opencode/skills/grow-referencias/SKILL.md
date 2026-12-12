---
name: grow-referencias
description: Dirección de arte de GROW, estructura cinematográfica del reel de referencia y reglas de React Bits. Usar al diseñar, maquetar o revisar pantallas.
---

# GROW — referencias de diseño

## Regla de entrada

Antes de cualquier tarea visual: leer `docs/REFERENCIAS.md` (análisis completo del reel) y `PROMPT-DISENO.md` (secciones 5–7).

## La estructura que hay que seguir

Del reel `https://www.instagram.com/p/DguY9gkTHXI/` (sitio "Corn Revolution" de Pioneer, analizado fotograma a fotograma):

1. Chrome mínimo: hamburguesa + wordmark. Nada de nav bar con links.
2. Capítulos full-screen con scroll: statement en mayúsculas (4–7 palabras) + párrafo de 2–4 líneas + UNA acción.
3. Fondos de partículas por escena: semillas/brote, matriz de datos, hélice/partículas ámbar, foto real integrada con gradiente.
4. Badge circular con texto rotante como acción sutil (SVG rotación lenta + botón real accesible).
5. Footer mínimo tipo menú de enlaces sobre degradado verde oscuro.
6. Los datos duros son los titulares ("LESS THAN 0.01% OF SEEDS MAKE IT." → versión GROW: "MENOS DEL 1% DE LAS SEMILLAS LLEGA A COSECHA.").

## Síntesis visual

- Mundo narrativo: negro profundo (`--dark`), partículas verdes y ámbar, statements enormes (`clamp(2.6rem, 7vw, 6.5rem)`).
- Mundo práctico (catálogo/detalle): marfil (`--bg`), acentos verde bosque + ámbar, serif itálica para una palabra por titular, hairlines, grano fino 3–4%.
- Transición negro→marfil con `GradualBlur` o degradado.
- Máximo 2 fondos WebGL por página, nunca en el mismo viewport, pausados fuera de viewport.
- Movimiento: `transform` + `opacity`, easing `var(--ease)`, stagger 40–70ms, hover eleva 2px como máximo.

## React Bits (regla dura)

- Variante `JS-CSS`: un `.jsx` + un `.css` hermano, guardar los dos en `src/components/reactbits/`.
- **Nunca escribir el código de memoria.** Descargar de `https://reactbits.dev/r/<Nombre>-JS-CSS.json` (campo `files[].content`) e índice en `https://reactbits.dev/r/registry.json`.
- reactbits.dev es una SPA: ruta inventada devuelve HTTP 200 con HTML. Validar JSON antes de usar.
- Leer las props reales en el archivo descargado. No inventar props.
- Dependencias de los componentes (`motion`, `gsap`, `@gsap/react`, `ogl`): justificar y pedir autorización antes de instalar. `three` ya está autorizado e instalado (D-20) para piezas 3D.
- Máximo 2–3 animaciones por pantalla; nada de animaciones en párrafos, precios ni datos críticos.

## Piezas 3D y escena scroll (aprobadas en GROW)

- **`Lanyard`** (three): la credencial 3D del club en la home — caras generadas en runtime con canvas (`lib/credentialArt.js`). Chunk lazy + `useInView`: un solo modelo 3D por página y solo cuando entra al viewport.
- Otros modelos 3D del registro que usan three: `BlobCursor`, `Hyperspeed`, `ColorBends`, `PaperCrumple` (evaluar uno por vez).
- **`PlantScene`** (propio, sin deps): escena scroll por etapas con scroll-driven animations de CSS (`view-timeline` + `animation-range`). Es el patrón de referencia para cualquier escena futura por etapas (ver D-21 en `docs/DECISIONES.md`). Regla clave de SVG: las animaciones CSS transform van en un `<g>` interno; el `<g>` externo conserva el transform de atributo (CSS transform sobrescribe el atributo).

## Prohibido

Neón psicodélico, hojas estampadas como decoración, degradados arcoíris, emojis, iconografía de relleno, texto sobre partículas sin gradiente de protección.
