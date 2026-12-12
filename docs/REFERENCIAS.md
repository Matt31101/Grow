# REFERENCIAS.md — Dirección de arte y modelos de GROW

> Leer este archivo ANTES de cualquier tarea de diseño, estética o creación de páginas.
> Las referencias definen el NIVEL DE ACABADO. No copiar contenido ni layout; extraer el criterio.

## 1. Referencia principal — web del reel "Websites in 2027" (Pioneer · Corn Revolution)

Video: `https://www.instagram.com/p/DguY9gkTHXI/` (@itsbrandonwebdev, 2 días). El reel muestra grabado en una laptop el sitio de la campaña **"Corn Revolution" de Pioneer** (semillas de maíz / fitomejoramiento). Analizado fotograma a fotograma. Es la estructura que este proyecto debe seguir.

### Estructura observada (fotogramas 0.5s–11.5s)

1. **Chrome mínimo.** Sin barra de navegación tradicional: solo menú hamburguesa + wordmark pequeño. La web es la experiencia, no el menú.
2. **Capítulos a pantalla completa que avanzan con el scroll.** Cada escena es un capítulo de una historia: un *statement* en mayúsculas, condensado y enorme + un párrafo corto de apoyo (2–4 líneas).
   - Statements vistos: "OUR BREEDERS DIAL IT IN. FURTHER." · "WE TAKE IT TO THE FIELD." · "TESTING. TESTING AND MORE TESTING." · "LESS THAN 0.01% OF SEEDS MAKE IT."
   - El dato duro funciona como titular: un número brutal genera el impacto.
3. **Fondos WebGL de partículas por escena**, cada una con su motivo:
   - semillas verdes flotando / germinando sobre negro,
   - **hélice de ADN** formada por partículas naranjas (genética),
   - grilla de partículas verdes tipo matriz (datos / testing),
   - fotografía real integrada a la escena (planta, campo) mezclada con el partículado.
4. **Badge circular con texto rotante** ("LEARN MORE") como única acción por escena: CTA sutil, no botón chillón.
5. **Contraste dramático:** negros profundos con verdes y ámbar/naranja. La foto real aparece de golpe dentro del mundo de partículas.
6. **Footer mínimo tipo menú:** lista de enlaces simples (SIGN UP FOR NEWS · CONTACT A TERRITORY MANAGER · LEGAL AND TRADEMARK · VISIT PODCAST · VISIT PIONEER.COM), sobre un degradado verde oscuro.
7. **Ritual de scroll:** la marca cuenta su proceso capítulo a capítulo; el usuario "viaja" por la historia.

### Síntesis aplicable a GROW

La misma gramática, contada desde el grow shop: capítulos **DE LA SEMILLA A LA COSECHA**, partículas orgánicas (esporas, hojas, luz de cultivo), datos duros como statements, una sola acción por capítulo (kit o categoría), catálogo y detalle como capítulos "prácticos" después de la historia.

## 2. Referencia secundaria — nivel de acabado editorial

- `https://alcancita-one.vercel.app` — fondo oscuro profundo con acento esmeralda, titular grande con una palabra en serif itálica, grid sutil con máscara radial, tarjetas con borde de 1px y spotlight, etiquetas micro en mayúsculas con tracking amplio, mucho aire, números tabulares, grano fino.
- `https://calefonesyhornos.vercel.app` — serif editorial (Instrument Serif) + sans geométrica (Inter Tight), tono humano y directo, confianza local (reseñas, disponibilidad), WhatsApp como acción principal, prueba social visible.

**Síntesis GROW:** base oscura cinematográfica para la historia (hero + capítulos), base clara marfil para el catálogo y el detalle (donde manda el producto), verde bosque + ámbar como acentos, serif itálica para una palabra por titular, bordes hairline, grano fino, movimiento lento.

## 3. Catálogo React Bits (variante JS-CSS)

- Registro oficial: `https://reactbits.dev/r/registry.json`
- Un componente: `https://reactbits.dev/r/<Nombre>-JS-CSS.json` → `files[].content` trae el código real.
- La web es una SPA: ruta inventada devuelve HTTP 200 con HTML. **Validar que el cuerpo sea JSON antes de usarlo.**
- **Nunca escribir el código de un componente de memoria.** Descargarlo siempre.
- Leer las props reales en el archivo descargado; no inventar props.
- Candidatos para el estilo cinematográfico de Grow (verificar `deps` en el registro antes de elegir): fondos de partículas y gradientes para las escenas (`Aurora`, `Silk`, `LightRays`, `DotField`, `Hyperspeed`, `Particles` si existen), texto (`SplitText`, `BlurText`, `GradientText`, `ShinyText`), tarjetas de producto (`SpotlightCard`, `TiltedCard`, `GlareHover`), entrada de capítulos (`AnimatedContent`, `FadeContent`, `ScrollExpand`, `GradualBlur`), navegación (`PillNav`, `Magnet`, `LogoLoop`), métricas (`CountUp`).
- Máximo 2–3 animaciones por pantalla; los fondos WebGL se cargan con `React.lazy` + `IntersectionObserver` y se pausan fuera de viewport.
