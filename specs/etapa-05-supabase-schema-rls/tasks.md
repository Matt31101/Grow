# Tasks — etapa 05 supabase schema rls

- [x] Proyecto `grow-cultivo` creado vía MCP (sa-east-1) tras pausar el prototipo inmobiliario (confirmado por el dueño; datos conservados)
- [x] Migración `init_schema_rls`: tablas, `is_admin()` (app_metadata), policies por tabla, grants mínimos, trigger `touch_updated_at`, bucket `products`
- [x] Migración `add_products_highlight` (la columna faltaba y el seed lo marcó)
- [x] Migración `seed_catalog`: 8 categorías + 10 productos (on conflict do nothing)
- [x] Smoke tests REST: anon lee productos ✓; anon NO lee inquiries (401) ✓
- [x] `@supabase/supabase-js` instalado (D-18) + `.env.local` con URL y key anon (no commiteado)
- [x] `supabaseClient.js` (hasSupabase) + `productsApi.js` async con fallback + `inquiriesApi.js`
- [x] CatalogoPage y ProductoPage async (loading/ready/notfound); filtros sobre la lista cargada
- [x] PurchaseCard: guarda consulta en la base y abre WhatsApp; estados ok/error con aria-live
- [x] Prueba E2E del formulario: insert verificado en la base (status 'nueva') y fila de prueba borrada
- [x] build OK + consola limpia; docs/SUPABASE.md completo; D-18/D-19
- [x] commit `etapa-05: supabase schema rls y datos conectados`
