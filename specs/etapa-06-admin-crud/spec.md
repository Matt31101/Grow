# Etapa 06 — Panel admin CRUD

## Objetivo de la etapa

Panel privado en `/admin`: login, CRUD de productos con cambio de stock en un click, y gestión de consultas (estados). Protegido por sesión + `app_metadata.role = 'admin'`.

## Alcance

**Incluye:**
- Usuario admin creado: `grow.admin.uy@gmail.com` (placeholder de email, D-02) con contraseña inicial que el dueño debe cambiar. Rol asignado por SQL en `app_metadata`.
- `context/auth-context.js` — `AuthProvider` (getSession + onAuthStateChange) y `useAuth` con `isAdmin`.
- `AdminGate` — redirige a `/admin/login` sin sesión; bloquea si no es admin.
- `AdminLayout` — sidebar sobrio: Productos · Consultas · Ver web · Cerrar sesión.
- `/admin` (productos): tabla → tarjetas <900px, editor inline (crear/editar), cambio de stock con un click, eliminar con confirmación en dos pasos.
- `/admin/consultas`: tarjetas con datos del interesado, producto consultado y avance de estado (`nueva` → `contactada` → `cerrada`).
- `lib/adminApi.js` — única puerta admin; sin fallback de datos simulados (error explícito).
- Formulario con validación visible; specs se editan como líneas "Etiqueta: valor" y se guardan como jsonb.

**No incluye:** subida de imágenes (etapa-08), tests automáticos (etapa-07), SEO.

## Criterios de aceptación

- [ ] `/admin` sin sesión redirige a `/admin/login`; con sesión de no-admin muestra mensaje de bloqueo.
- [ ] Login funciona; logout vuelve al login (y exige re-login si el rol cambia — trampa conocida).
- [ ] Crear producto, editarlo, cambiar stock con un click y eliminarlo funciona contra Supabase.
- [ ] Consultas: aparecen con producto y teléfono; cambiar estado persiste.
- [ ] El catálogo público refleja los cambios (mismo `productsApi`).
- [ ] `npm run build` OK; consola limpia; commit `etapa-06: panel admin crud`.
