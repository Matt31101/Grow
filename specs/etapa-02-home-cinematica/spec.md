# Etapa 02 — Home cinematográfica

## Objetivo de la etapa

La home se lee como una historia: capítulos 00–04 (de la semilla a la cosecha) a pantalla completa con statements que se revelan por palabras, fondos de partículas orgánicos por capítulo, una sola acción por capítulo y la transición negro→marfil al final.

## Alcance

**Incluye:**
- `SceneChapter` reutilizable: número de capítulo, statement, párrafo, una acción.
- `StatementReveal`: entrada del statement por palabras (stagger 40–70ms), texto siempre en el DOM, `prefers-reduced-motion` lo muestra estático.
- `ParticleField`: fondo de partículas en canvas 2D a mano (sin dependencias), pausado fuera de viewport, fallback estático con reduced-motion.
- `RotatingBadge`: badge circular con texto rotante (SVG), envuelve un botón real accesible.
- HomePage con capítulos: 00 Hero · 01 Germinar · 02 Vegetar · 03 Florecer · 04 Cosechar.
- Transición `GradualBlur` del negro al marfil + bloque de cierre en marfil con aviso de próximas secciones.

**No incluye:** marquee de categorías, productos destacados, guía, testimonios, CTA final con formulario, catálogo (etapas 03+), React Bits descargados (se incorporan cuando toque tarjetas de producto).

## Criterios de aceptación

- [ ] Cada capítulo tiene una sola acción visible y funcional.
- [ ] Los statements se ven completos y legibles sobre las partículas (gradiente de protección).
- [ ] Los fondos de partículas se pausan fuera de viewport y no corren con `prefers-reduced-motion`.
- [ ] El texto de los statements existe en el DOM (inspeccionable).
- [ ] Sin scroll horizontal en 360px; consola sin errores; `npm run build` OK.
- [ ] `MEMORY.md` actualizado, decisión D-12 registrada, commit `etapa-02: home cinematica`.

## Riesgos y decisiones nuevas

- D-12 (proponer): partículas en canvas 2D hecho a mano, sin `ogl`/`gsap` — menos peso, control por capítulo, cero autorizaciones. React Bits queda para textos/tarjetas de etapas posteriores.
- Fotos reales del capítulo 04: placeholder de color/gradiente hasta tener imágenes (D-09).
