---
name: grow-maestro
description: Contexto, stack y convenciones del proyecto GROW (grow shop con React, Vite, CSS puro y Supabase). Usar al iniciar o retomar cualquier tarea del proyecto.
---

# GROW — contexto maestro

## El negocio

Grow shop de cultivo de interior: semillas, fertilizantes, iluminación, carpas, ventilación, sustratos, riego, herramientas. Marca de trabajo: GROW. Idioma: español rioplatense. Sin carrito ni pagos en la primera versión: catálogo + asesoramiento y cierre por WhatsApp. Estados de producto: `disponible`, `bajo stock`, `agotado`. Consultas: `nueva`, `contactada`, `cerrada`.

## Stack

- React 19 + Vite, JavaScript puro. **No TypeScript**, no `.ts`/`.tsx`.
- CSS puro por componente. **No Tailwind**, no CSS-in-JS, no librerías de UI.
- Supabase: Auth, Postgres, Storage y RLS (cuando se aplique el backend).
- React Router DOM solo cuando existan rutas reales (home + catálogo + detalle).
- **Diseño:** estructura cinematográfica del reel de referencia (Pioneer · Corn Revolution) + React Bits variante `JS-CSS`. Leer `docs/REFERENCIAS.md` y la skill `grow-referencias` antes de cualquier tarea visual.

## Mapa de carpetas

```
app/src/components/   Layout, Header, Footer, WhatsAppButton, ProductCard,
                      SceneChapter, RotatingBadge, reactbits/, admin/
app/src/pages/        HomePage, CatalogoPage, ProductoPage, ContactoPage, admin/*
app/src/lib/          supabaseClient, siteConfig, format, slug, validation,
                      productsApi, categoriesApi, inquiriesApi
app/src/data/         fallbackContent.js
app/src/styles/       tokens.css + global.css + CSS por componente/página
supabase/             migrations/, seed
specs/                etapa-01-base ... etapa-08-deploy, _plantilla
docs/                 REFERENCIAS.md, DECISIONES.md, producto.md, SUPABASE.md
```

## Convenciones de nombres

- Componentes y páginas: PascalCase, un archivo por componente, CSS hermano homónimo.
- Módulos de datos: camelCase terminados en `Api` (`productsApi.js`), funciones nombradas (`listProducts`, `createInquiry`).
- Tablas y columnas: snake_case en inglés (`price_uyu`, `stock_status`). Copy visible en español.
- Imágenes en Storage: `products/<slug>.webp`.

## Reglas de negocio

- Datos de marca y contacto SOLO desde `src/lib/siteConfig.js`. WhatsApp con mensaje prellenado según producto.
- Precios con `Intl.NumberFormat` desde `src/lib/format.js`; nunca hardcodeados en JSX.
- Si Supabase falla, `fallbackContent.js` mantiene la web pública usable; el admin nunca simula datos.
- Consultas: la inserción pública fuerza `status = 'nueva'`.

## Flujo de trabajo por etapas

1. `etapa-01-base`: tokens del tema cinematográfico, layout, chrome mínimo.
2. `etapa-02-home-cinematica`: capítulos 00–04 con partículas y statements.
3. `etapa-03-catalogo`: página de catálogo con filtros.
4. `etapa-04-detalle-producto`: detalle con ficha técnica y WhatsApp.
5. `etapa-05-supabase-schema-rls`: tablas, policies, storage, seed.
6. `etapa-06-admin-crud`: login y CRUD de productos/categorías/consultas.
7. `etapa-07-seo-tests`: SEO, hardening, pruebas.
8. `etapa-08-deploy`: hosting, dominio, pulido final.

Trabajar de a una etapa con `specs/etapa-XX/`. Al cerrar: build OK, documentación y `MEMORY.md` actualizados, commit `etapa-NN: descripción`.

## Qué no hacer

- No agregar dependencias sin registrar la decisión en `docs/DECISIONES.md`.
- No mezclar capas: las páginas no llaman a Supabaso directo, usan `src/lib/*Api.js`.
- No usar `service_role` en el cliente ni en variables `VITE_*`.
- No usar la estética cliché grow shop (neón psicodélico, hojas estampadas).
- No reescribir archivos completos para un cambio puntual.
