# Etapa 05 — Supabase schema + RLS

## Objetivo de la etapa

Backend aplicado en el proyecto Supabase `grow-cultivo` (`bqyntbaojgrfxoafivsr`, sa-east-1): tablas con RLS desde el nacimiento, seed del catálogo, frontend conectado con fallback local y consultas guardando en la base.

## Alcance

**Incluye:**
- Creación del proyecto vía MCP (tras pausar el prototipo inmobiliario, con autorización del dueño).
- Migraciones: `init_schema_rls` (tablas + policies + grants + trigger `touch_updated_at` + bucket `products`), `add_products_highlight`, `seed_catalog` (8 categorías + 10 productos).
- `@supabase/supabase-js` (D-18), `supabaseClient.js` con detección de env.
- `productsApi.js` async con fallback a `fallbackContent.js` (D-10); `filterProducts` ahora puro sobre la lista cargada.
- `inquiriesApi.js`: insert de consultas sin enviar `status` (la base fuerza `'nueva'`).
- CatalogoPage y ProductoPage cargan datos async (estados loading/ready/notfound); PurchaseCard guarda la consulta y abre WhatsApp, con estados "ok"/"error" en aria-live.

**No incluye:** panel admin (etapa-06), imágenes reales en storage, tests automáticos.

## Criterios de aceptación

- [x] Proyecto creado y migraciones/seed aplicadas vía MCP.
- [x] REST anon lee productos y NO puede leer `inquiries` (401 verificado).
- [x] El formulario del detalle inserta una consulta con `status='nueva'` desde anon (probado con fila de prueba, luego borrada).
- [x] El catálogo muestra los 10 productos desde Supabase (requests a supabase.co verificados en la pestaña).
- [x] Sin `.env.local` commiteado; sin `service_role` en ningún lado.
- [x] Build OK; consola limpia; D-18/D-19 en DECISIONES.md; docs/SUPABASE.md completo.
