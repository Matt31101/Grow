---
name: grow-frontend
description: Estructura de componentes React de GROW con Vite, JavaScript y CSS, capa de datos y manejo de carga/errores. Usar al escribir o refactorizar componentes.
---

# GROW — frontend

## Capas (no mezclar)

1. `pages/` — componen componentes y llaman a la capa de datos. Nunca importan `supabaseClient`.
2. `components/` — presentacionales y reutilizables. Reciben datos por props.
3. `lib/*Api.js` — única puerta a Supabase. Exportan funciones nombradas (`listProducts`, `createInquiry`) que devuelven datos ya normalizados o lanzan error limpio.
4. `lib/siteConfig.js` — marca, ciudad, WhatsApp, textos. Fuente única.
5. `data/fallbackContent.js` — catálogo de respaldo para modo demo.

## Patrones

- Componente por archivo, `export default function ProductCard()`, CSS hermano homónimo.
- Estados de pantalla: `loading` (skeleton sobrio, sin spinners chillones), `error` (mensaje + reintento), `empty` (mensaje + acción).
- El fetch va en el componente de página con `useEffect` + AbortController; los componentes hijos son puros.
- Formateo centralizado en `lib/format.js` (`Intl.NumberFormat` para precios; moneda definida en `siteConfig`).
- Slugs con `lib/slug.js`; rutas en español, minúsculas con guiones.
- Sin estilos inline; todo en el CSS del componente. Tokens en `src/styles/tokens.css`.

## Estética (resumen rápido, detalle en grow-referencias)

- Capítulos narrativos: componente `SceneChapter` reutilizable (fondo + statement + párrafo + acción).
- Statements con animación de entrada por palabras; el texto siempre existe en el DOM.
- `prefers-reduced-motion: reduce` desactiva todo el movimiento decorativo.
- Targets táctiles ≥ 44px, foco visible, sin scroll horizontal.

## Qué no hacer

- No hardcodear WhatsApp, ciudad ni marca en componentes.
- No usar TypeScript ni Tailwind.
- No instalar librerías sin registrar la decisión en `docs/DECISIONES.md`.
- No reescribir un archivo completo para un cambio puntual.
