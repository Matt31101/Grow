---
name: grow-backend
description: Modelo de datos, RLS, autenticación y almacenamiento de Supabase para GROW. Usar al crear tablas, policies, consultas o subir imágenes.
---

# GROW — backend Supabase

## Reglas duras

- Toda tabla nace con RLS habilitado y policies explícitas. Sin policy, no se crea la tabla.
- No usar `service_role` en el cliente, scripts ni `VITE_*`. Solo la anon key del cliente.
- Admin por `app_metadata.role = 'admin'` (nunca `user_metadata` ni estado de React). Cambio de rol exige re-login.
- La inserción pública de consultas fuerza `status = 'nueva'` (ignorar el valor que envíe el cliente).
- Grants mínimos: `anon` SELECT de lectura pública; INSERT solo en `inquiries`; el resto solo admin.

## Tablas

- `categories` — id, name, slug, sort_order. Lectura pública.
- `products` — id, name, slug, brand, category_id, use (germinacion/vegetativo/floracion), level (principiante/intermedio/avanzado), price, currency, stock_status (`disponible`/`bajo_stock`/`agotado`), specs (jsonb: ficha técnica), images (text[]), description, is_featured. Lectura pública; escritura admin.
- `inquiries` — id, name, phone, message, product_id (nullable), status (`nueva`/`contactada`/`cerrada`), created_at. Insert público forzando `status='nueva'`; lectura/escritura solo admin.

## Storage

- Bucket `products`: imágenes en `products/<slug>-NN.webp` (WebP, máx. 1600px, < 200KB). URL pública de lectura.

## Flujo

1. Escribir la migración en `supabase/migrations/` (tablas + RLS + grants + índices).
2. Actualizar `docs/SUPABASE.md` con la tabla nueva y sus policies.
3. Probar con el cliente anon: lo que debe ser público funciona; lo que no, falla con 403.
4. Seed inicial en `supabase/seed.sql` (8–10 productos coherentes).
5. La capa `src/lib/*Api.js` es la única que consume estas tablas.

## Trampas conocidas

- Insert sin `.select()` desde `anon` falla si la policy no otorga SELECT.
- `jsonb` para specs permite fichas técnicas flexibles por tipo de producto (carpa vs. fertilizante).
- Índices en `products.slug` (unique) y `products.category_id`.
