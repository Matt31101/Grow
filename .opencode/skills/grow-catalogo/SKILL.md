---
name: grow-catalogo
description: Gestión del catálogo de GROW, tarjetas de producto, filtros y panel privado de crear, editar, cambiar stock y eliminar. Usar al construir o modificar el CRUD y el catálogo.
---

# GROW — catálogo y panel

## Modelo de producto

Campos visibles: nombre, marca, categoría, uso (germinación/vegetativo/floración), nivel (principiante/intermedio/avanzado), precio, stock (`disponible`/`bajo_stock`/`agotado`), ficha técnica (`specs` jsonb), imágenes, descripción, destacado.

## Catálogo público (`/catalogo`)

- Filtros como chips con borde: categoría, uso, nivel, stock. Uno activo a la vez por tipo; estado vacío sobrio con acción "Quitar filtros".
- Tarjeta: foto 4:3 con `GlareHover`, chip de categoría, nombre, marca, 3 datos, precio tabular, estado de stock.
- Orden sugerido: destacados primero, luego alfabético.

## Detalle (`/catalogo/:slug`)

- Galería principal + miniaturas + modal Masonry; contador "3 / 12".
- Ficha técnica en grilla de 2 columnas con íconos lineales (datos duros según tipo: carpa → dimensiones/lona/ventanas; LED → consumo/espectro/área; extractor → caudal/ruido/diámetro).
- Columna sticky de compra: precio, cantidad, formulario de 3 campos, WhatsApp "Consultar stock" con mensaje prellenado que incluye nombre y slug del producto.
- Productos relacionados: 3 del mismo uso o categoría.
- `agotado`: velo + chip, CTA "Consultar por reposición".
- Móvil: barra inferior fija con precio + WhatsApp (64px, `safe-area-inset-bottom`), la tarjeta de compra pasa al final.

## Panel admin

- Sin animaciones decorativas; sidebar simple, tablas legibles, validación visible.
- Funciones: CRUD de productos y categorías; cambiar stock con un click; gestionar consultas (`nueva` → `contactada` → `cerrada`).
- Login con admin por `app_metadata.role` (ver grow-backend).
- Imágenes: subida a Storage `products/<slug>-NN.webp`, reemplazo con confirmación.
- Nunca simular datos: si Supabase falla, mostrar error, no modo demo.

## Validaciones

- Nombre requerido (2–80), slug único, precio > 0, categoría existente, imágenes 3–4 por producto (mín. 1).
- Consultas: nombre (2–60), teléfono, mensaje (10–500).
