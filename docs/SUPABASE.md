# SUPABASE.md — Backend de Grow

> Se completa al ejecutar la etapa de backend. Regla: toda tabla nace con RLS y policies explícitas.

## Proyecto

- Pendiente de crear. Anotar aquí: nombre del proyecto, ref (`abcdefgh...`), región.

## Tablas previstas

| Tabla | Uso | Notas RLS |
| --- | --- | --- |
| `categories` | categorías del catálogo | lectura pública `anon`; escritura solo admin |
| `products` | productos: nombre, marca, categoría, uso, nivel, precio, stock, slug, imágenes, ficha técnica | lectura pública; escritura solo admin; estados `disponible`, `bajo_stock`, `agotado` |
| `inquiries` | consultas de interesados | insert público forzando `status='nueva'`; lectura solo admin |

## Reglas aprendidas (aplicar sí o sí)

- No usar `service_role` en el cliente ni en `VITE_*`.
- Admin por `app_metadata.role = 'admin'`; cambio de rol exige re-login.
- La inserción pública de consultas siempre fuerza `status = 'nueva'` (nunca aceptar el campo del cliente).
- Grants mínimos: `anon` solo SELECT (y INSERT en `inquiries`), `authenticated` según policies.
- Storage: `products/<slug>.webp` para imágenes de producto.

## Variables de entorno

`.env.local` (no se commitea):
```
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```
