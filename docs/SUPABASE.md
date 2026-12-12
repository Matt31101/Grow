# SUPABASE.md — Backend de Grow

## Proyecto

- **Nombre:** grow-cultivo
- **Ref:** `bqyntbaojgrfxoafivsr` · región `sa-east-1` · estado ACTIVE_HEALTHY
- Credenciales del cliente en `app/.env.local` (no se commitean): `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY` (key legacy `anon`).
- MCP de Supabase conectado a nivel de usuario (OAuth); el proyecto se creó con él.
- **Nota:** la organización está al límite de 2 proyectos gratis; se pausó el prototipo inmobiliario ("pym210823@gmail.com's Project", `asegmqxprusvdhdiheis`) para crear este. Sus datos se conservan y se puede restaurar desde el dashboard.

## Migraciones aplicadas

1. `init_schema_rls` — tablas + RLS + grants + trigger + storage
2. `add_products_highlight` — columna `highlight text not null default ''`
3. `seed_catalog` — 8 categorías + 10 productos de maqueta (D-10)

## Tablas

| Tabla | Uso | RLS |
| --- | --- | --- |
| `categories` | categorías del catálogo (`name`, `slug`, `sort_order`) | lectura pública; escritura admin |
| `products` | nombre, slug, marca, category_id, use, level, price, stock_status, specs (jsonb), images (text[]), description, is_featured, is_active, highlight | lectura pública solo `is_active`; escritura admin |
| `inquiries` | name, phone, message, product_id, quantity, status | insert público forzado a `status='nueva'`; resto solo admin |

## Reglas implementadas (verificadas)

- `is_admin()` lee `app_metadata.role` del JWT (security definer, search_path fijado).
- anon: SELECT en `categories`/`products` activos; INSERT en `inquiries` (sin SELECT — verificado 401).
- Admin: todo. Cambio de rol exige re-login.
- La inserción pública de consultas nunca acepta `status` del cliente (ni siquiera se lo pedimos; default + check).
- Storage bucket público `products` con policies de escritura admin (`products/<slug>-NN.webp`).
- Trigger `touch_updated_at` en products.

## Pruebas hechas (2026-12-12)

- REST anon lee 3 productos destacados ✓
- REST anon NO lee `inquiries` (401) ✓
- Formulario del detalle inserta consulta desde anon con `status='nueva'` ✓ (probado y borrada la fila de prueba)

## Variables de entorno

`.env.local` (no se commitea):
```
VITE_SUPABASE_URL=https://bqyntbaojgrfxoafivsr.supabase.co
VITE_SUPABASE_ANON_KEY=<key anon legacy>
```

## Pendientes

- [ ] Panel admin (etapa-06): login + CRUD de productos/categorías + gestión de consultas
- [ ] Subida de imágenes reales al bucket `products` y poblar `products.images`
- [ ] Hardening Leaked Password Protection en el dashboard
