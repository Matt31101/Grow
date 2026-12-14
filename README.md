# GROW 🌱

![Portada de GROW](docs/screenshots/home.jpg)

Grow shop de cultivo de interior en Montevideo. Web pública con catálogo, fichas técnicas y consultas; panel de administración para productos, stock y mensajes.

**Demo online:** https://matt31101.github.io/Grow/

**Stack:** React 19 + Vite · Supabase (Postgres, RLS, Auth y Storage) · React Router · React Bits + Three.js

**Calidad:** Lighthouse **100 / 100 / 100** en home, catálogo y ficha de producto (accesibilidad, buenas prácticas y SEO).

## Qué mirar

| Ruta | Qué muestra |
|---|---|
| `/` | Home editorial con fondo de plantas, partículas y credencial 3D del club. |
| `/catalogo` | 10 productos con filtros por categoría, uso, nivel y stock. |
| `/catalogo/:slug` | Ficha con galería, ficha técnica, pasos de uso, relacionados y JSON-LD `Product`. |
| `/contacto` | Formulario de asesoramiento que guarda la consulta en Supabase. |
| `/admin/login` | Panel para productos, stock y consultas (requiere Supabase y rol admin). |

- Catálogo leído desde Supabase con respaldo local para que la demo nunca quede vacía.
- Consultas por WhatsApp por producto y formulario con validación.
- Sitemap con home, catálogo, las 10 fichas y contacto; `robots.txt` excluye `/admin`.
- Diseño responsive, foco visible, `prefers-reduced-motion` y contraste AA.

## Demo vs producción

La demo pública usa datos de maqueta: nombres de producto, precios, stock, teléfono y email son de ejemplo, y las fotos de producto son de Pexels. El panel admin necesita un proyecto Supabase con las migraciones de `supabase/` y un usuario con `app_metadata.role = "admin"`.

Antes de publicar para un cliente:

1. Reemplazar datos de marca y contacto en `app/src/lib/siteConfig.js`.
2. Cargar productos, precios, stock e imágenes reales.
3. Revisar la normativa local sobre venta de semillas.
4. Definir dominio y ejecutar el deploy con `VITE_SITE_URL` y `VITE_BASE_PATH`.
5. Correr `npm test`, `npm run build` y una revisión de Lighthouse.

## Correr en local

```bash
cd app
npm install
npm run dev        # http://localhost:5173
```

Variables en `app/.env.local` (no se commitea):

```env
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
VITE_SITE_URL=https://grow.uy
VITE_BASE_PATH=/Grow/
```

Sin las variables de Supabase la app funciona en modo demo con el catálogo de respaldo.

## Scripts

```bash
npm run build        # build de producción en app/dist
npm run preview      # sirve el build
npm test             # pruebas de catálogo, slugs y formato
npm run deploy:pages # build + push a la rama gh-pages
```

## Deploy

GitHub Pages desde la rama `gh-pages`:

```bash
cd app
npm run deploy:pages
```

`netlify.toml` en la raíz queda como alternativa con redirect SPA y headers de seguridad.

## Estructura

```text
app/                    aplicación React + Vite
  src/pages/            home, catálogo, ficha, contacto y admin
  src/lib/              APIs de Supabase, filtros, formato y SEO
  src/data/             catálogo de respaldo
  src/assets/           imágenes del catálogo y fondos
supabase/               migraciones y seed
docs/                   decisiones, producto y Supabase
specs/                  etapas con spec, plan y tareas
```

## Panel admin

`/admin/login` permite crear y editar productos, cambiar stock y leer consultas. El rol se asigna en Supabase con `app_metadata.role = 'admin'`; cambiar el rol exige volver a iniciar sesión.

## Fotos y licencias

- Fotografías de producto: Pexels (licencia libre, sin atribución obligatoria).
- Fondos y credencial: activos del proyecto.
- Tipografías: Archivo y Fraunces vía Google Fonts.
