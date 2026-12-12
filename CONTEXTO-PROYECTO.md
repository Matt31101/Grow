# GROW — Contexto del proyecto

Grow shop especializado en cultivo de interior. Web pública cinematográfica + catálogo + panel admin. La estructura de la web sigue el reel de referencia (Pioneer · Corn Revolution, `https://www.instagram.com/p/DguY9gkTHXI/`): capítulos a pantalla completa con statements, fondos de partículas y una acción por capítulo. Análisis completo en `docs/REFERENCIAS.md`.

## Stack
- React 19 + Vite (JavaScript, sin TypeScript)
- CSS plano, tokens en `src/styles/tokens.css`
- React Bits (variante JS-CSS, solo desde el registro oficial)
- Supabase (pendiente: tablas, RLS, autenticación y almacenamiento)
- Git: commits `etapa-NN: descripción breve`

## Estructura del proyecto

```
AGENTS.md              ← guía operativa para la IA (leer primero)
MEMORY.md              ← memoria de trabajo (estado, trampas, pendientes)
PROMPT-DISENO.md       ← prompt maestro para generar/construir la web
CONTEXTO-PROYECTO.md   ← este archivo
app/                   ← aplicación Vite + React
docs/
  REFERENCIAS.md       ← análisis del reel + nivel de acabado + React Bits
  DECISIONES.md        ← registro de decisiones (D-01...)
  producto.md          ← qué es Grow, usuario, modelo de datos
  SUPABASE.md          ← backend (se completa en su etapa)
specs/
  _plantilla/          ← plantilla para crear etapas
.opencode/
  skills/grow-*        ← 7 skills que la IA carga según la tarea
  commands/            ← diseno, implementar, revisar, etapa
```

## Reglas de oro

1. Datos de marca y contacto solo en `siteConfig` — nunca en componentes.
2. React Bits solo desde el registro oficial (`reactbits.dev/r/<Nombre>-JS-CSS.json`), nunca de memoria.
3. Estética sobria: nada de neón psicodélico ni hojas estampadas (D-08).
4. Venta por WhatsApp con mensaje prellenado; sin carrito en la primera versión (D-06).
5. Toda tabla nace con RLS (D-backend).

## Etapas (detalle en la skill grow-maestro)

01-base → 02-home-cinematica → 03-catalogo → 04-detalle-producto → 05-supabase → 06-admin → 07-seo-tests → 08-deploy

## Pendiente de definir por el dueño

- [ ] Nombre definitivo, ciudad y contacto (D-02)
- [ ] Moneda y precios (D-03)
- [ ] Nota legal sobre semillas (D-04)
- [ ] Fotos reales de productos (D-09)
