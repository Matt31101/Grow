# Etapa 01 — Base

## Objetivo de la etapa

Fundación del proyecto lista: dependencias instaladas, tokens del tema cinematográfico, chrome mínimo (Header con menú hamburguesa + Footer mínimo) y home placeholder usando los componentes base. Al cerrar, `npm run dev` muestra la web con el layout real y `npm run build` pasa.

## Alcance

**Incluye:**
- `npm install` en `app/`.
- Tokens CSS completos (paleta, tipografía, radios, sombras, easings) en `src/styles/tokens.css`.
- Estilos globales (grano fino, reset, foco, reduced-motion) en `src/styles/global.css`.
- `src/lib/siteConfig.js` (marca, ciudad, WhatsApp, textos clave — placeholders), `format.js`, `slug.js`.
- `src/components/Header.jsx` — chrome mínimo: hamburguesa + wordmark, blur al hacer scroll.
- `src/components/MenuOverlay.jsx` — panel full-screen con Escape y foco.
- `src/components/Footer.jsx` — menú mínimo tipo lista editorial.
- `src/pages/HomePage.jsx` — placeholder con la marca y una nota de etapa.
- Fuentes: Archivo (display + UI) y Fraunces itálica (acento), 2 familias máximo.

**No incluye:** capítulos con partículas y statements (etapa-02), catálogo, Supabase, router, React Bits.

## Criterios de aceptación

- [ ] `npm run build` sin errores ni advertencias propias.
- [ ] Header fijo con blur al hacer scroll; hamburguesa abre panel full-screen; Escape y click fuera lo cierran.
- [ ] Foco visible en todos los interactivos; navegación por teclado completa.
- [ ] Sin scroll horizontal en 360px; targets táctiles ≥ 44px.
- [ ] Todos los datos de marca salen de `siteConfig`.
- [ ] `prefers-reduced-motion` desactiva el movimiento decorativo.
- [ ] `MEMORY.md` actualizado y commit `etapa-01: base`.

## Riesgos y decisiones nuevas

- Sin router todavía: la home es la única pantalla (D-11 en DECISIONES.md si se confirma).
- Fuentes por Google Fonts CDN (cambiar a self-hosted en etapa-07 si hace falta).
