# producto.md — Qué es Grow

## El negocio

Grow shop especializado en cultivo de interior. Vende insumos y asesora: semillas, fertilizantes y nutrientes, iluminación, carpas de cultivo, ventilación y extracción, sustratos, riego y herramientas. Diferencial: asesoramiento de cultivador real ("gente que cultiva"), no vendedor de estantería.

## Qué vende la web

1. **Presencia de marca** con una home cinematográfica que cuenta la historia del cultivo (estructura del reel de referencia).
2. **Catálogo navegable** por categorías con filtros de uso (germinación, vegetativo, floración) y nivel (principiante, intermedio, avanzado).
3. **Detalle de producto** con ficha técnica, fotos, stock y consultas.
4. **Consultas / presupuesto**: formulario corto + WhatsApp con mensaje prellenado. Sin carrito ni pagos (D-06).

## Usuario

- Cultivador principiante que no sabe qué comprar → la web lo guía por capítulos y kits.
- Cultivador con experiencia que ya sabe qué busca → catálogo directo con ficha técnica.
- Idioma: español rioplatense. Tono: cálido, directo, sin jerga vendedora vacía.

## Datos clave (placeholders hasta confirmar)

- Nombre de trabajo: GROW (D-02).
- Ciudad, WhatsApp, email, horarios: en `src/lib/siteConfig.js`.
- Moneda y precios: D-03.
- Nota legal semillas: D-04.

## Modelo de datos previsto (detalle en docs/SUPABASE.md)

- `categories` — categorías del catálogo.
- `products` — nombre, marca, categoría, uso, nivel, precio, stock, slug, imágenes, ficha técnica.
- `inquiries` — consultas con estados `nueva`, `contactada`, `cerrada`.
- Panel admin: CRUD de productos y categorías, estados de stock, gestión de consultas.
