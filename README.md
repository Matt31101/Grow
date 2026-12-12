# GROW 🌱

Web pública y panel admin de **GROW**, un grow shop de cultivo de interior (semillas, fertilizantes, iluminación, carpas, ventilación, sustratos, riego y herramientas).

**Producción:** https://matt31101.github.io/Grow/

## Stack

- React 19 + Vite, JavaScript puro, CSS plano (sin TypeScript ni Tailwind).
- Supabase: Postgres con RLS, Auth (admin por `app_metadata.role`), Storage.
- React Bits (variante `JS-CSS`, descargados del registro oficial) + un modelo 3D con `three` (Lanyard).
- React Router con lazy loading y GitHub Pages con `404.html` para recargas profundas.

## Correr en local

```bash
cd app
npm install
npm run dev        # http://localhost:5173
```

Variables en `app/.env.local` (no se commitea):

```
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
VITE_SITE_URL=...        # dominio para robots/sitemap (placeholder: https://grow.uy)
VITE_BASE_PATH=...       # vacío salvo GitHub Pages (/Grow/)
```

## Deploy

```bash
cd app
npm run deploy:pages   # build + push a la rama gh-pages
```

Alternativa: `netlify.toml` en la raíz (redirect SPA + headers de seguridad).

## Panel admin

`/admin/login` — CRUD de productos, stock en un click y gestión de consultas. El rol se asigna con `app_metadata.role = 'admin'` en Supabase (cambiar rol exige re-login).

## Estructura

```
AGENTS.md               guía operativa para agentes (leer primero)
MEMORY.md               memoria de trabajo (estado, trampas, pendientes)
PROMPT-DISENO.md        prompt maestro para regenerar/extender la web
docs/                   referencias, decisiones, producto y Supabase
specs/                  etapas con spec, plan y tareas
app/src/                páginas, componentes, lib (capa de datos), styles
supabase/               migraciones y seed (espejo de lo aplicado)
.opencode/skills/       skills del proyecto (maestro, referencias, backend…)
```

## Fotos

- Las imágenes del cliente viven en `app/src/assets/` (AVIF/JPG optimizados).
- Las fotos de producto actuales son de stock de **Pexels** (licencia Pexels, uso libre sin atribución obligatoria) — se reemplazan por fotos propias cuando el negocio las entregue.
- Las imágenes del fondo y secciones también son del cliente; los placeholders de respaldo son SVG generados en `app/src/lib/placeholder.js`.

## Documentación

Toda la guía operativa, decisiones (D-01 a D-27) y trampas conocidas están en `AGENTS.md`, `MEMORY.md` y `docs/`.
