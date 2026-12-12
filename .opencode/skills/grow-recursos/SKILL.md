---
name: grow-recursos
description: Organización de fotografías, imágenes y recursos visuales de GROW, nombres, tamaños, formatos y almacenamiento. Usar al preparar, subir u ordenar fotos de productos.
---

# GROW — recursos visuales

## Estado actual

- Las fotos de la maqueta son **placeholders SVG** generados en `src/lib/placeholder.js` (D-09, D-13). Se reemplazan por fotos reales cuando el cliente las entregue.

## Reglas para las fotos reales

- Formato: **WebP**, máx. 1600px de ancho, < 200KB por imagen.
- 3–4 fotos por producto; la primera es la principal (4:3 en la tarjeta, main en la galería).
- Nombres en Storage: `products/<slug>-01.webp`, `-02`, `-03` (slug del producto, sin espacios).
- Al subir a Storage (`products/`), guardar la lista de URLs en `products.images` (text[]) de la base.
- El frontend usa `product.images` si existe; si no, cae a los placeholders — nunca mezclar medio subido.

## Preparación con herramientas

- Conversión: usar las herramientas del agente o ImageMagick/`npx sharp-cli` si está disponible; pedir autorización antes de instalar algo.
- El crédito de fotos de stock temporales (Unsplash/Pexels) va en el README y se quita al reemplazar.

## Dónde van las fotos del negocio

1. Cliente manda fotos (WhatsApp, Drive, zip) → organizar por slug de producto.
2. Convertir a WebP con las reglas de arriba.
3. Subir a Supabase Storage con el panel admin (cuando exista la subida) o vía MCP.
4. Actualizar `products.images` y verificar el detalle en la web.
