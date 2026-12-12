# MEMORY.md

Memoria de trabajo del proyecto. Se actualiza al cerrar cada etapa. No reemplaza a `docs/DECISIONES.md`.

## Estado actual

- **Etapa:** 0 de 8 — paquete de IA creado, sin código de aplicación todavía.
- **Estructura base:** `app/` con Vite + React 19 + JS + CSS puro, pantalla mínima "Grow" funcionando como placeholder. Sin `npm install` ejecutado en este proyecto.
- **Prompt maestro:** `PROMPT-DISENO.md` listo para copiar a cualquier modelo; incluye la estructura cinematográfica extraída del reel de referencia.
- **Referencias de diseño:** `docs/REFERENCIAS.md` con el análisis fotograma a fotograma del reel (Pioneer · Corn Revolution) y la síntesis aplicada a grow shop.
- **Skills del proyecto:** `.opencode/skills/grow-*` (maestro, referencias, frontend, backend, catálogo, SEO, testing). Se cargan solas según la tarea.
- **Comandos:** `.opencode/commands/` (diseno, feature, implementar, revisar).

## Hechos estables

- Negocio: grow shop de cultivo de interior. Categorías base: semillas, fertilizantes, iluminación, carpas de cultivo, ventilación, sustratos, riego, herramientas.
- Venta: catálogo + asesoramiento por WhatsApp. Sin carrito ni pagos en la primera versión.
- Estados de producto: `disponible`, `bajo stock`, `agotado`.
- Consultas: solicitudes con estados `nueva`, `contactada`, `cerrada`.
- Marca: "GROW" (nombre de trabajo). Ciudad, WhatsApp, email y precios: placeholders en `siteConfig` hasta definición (D-02, D-03).

## Pendientes de negocio

1. Confirmar nombre definitivo, ciudad y contacto (D-02, D-03).
2. Confirmar si vende semillas y bajo qué normativa local; ajustar redacción legal (D-04).
3. Definir moneda y precios.
4. Fotos reales de productos (por ahora Unsplash/Pexels para la maqueta).

## Trampas conocidas (aprendidas en proyectos anteriores)

- Insertar sin `.select()` desde `anon` falla si no hay grant de SELECT en la policy.
- Cambio de rol admin en `app_metadata` exige re-login para refrescar el JWT.
- `Intl.NumberFormat` puede devolver espacio duro; normalizar en tests.
- Rutas con lazy loading requieren redirect SPA en el hosting para recargas directas.
- PowerShell 5 agrega BOM con `Set-Content -Encoding utf8`; usar los tools de escritura del agente.
- reactbits.dev es una SPA: una ruta inventada devuelve HTTP 200 con HTML. Validar que la respuesta sea JSON real antes de usar un componente.
- Los componentes React Bits `JS-CSS` llegan en dos archivos (`.jsx` + `.css` hermano); guardar ambos.

## Próximo paso sugerido

Crear `specs/etapa-01-base` con la plantilla y arrancar la construcción: tokens del tema oscuro cinematográfico, layout base y primera escena del hero con partículas (pedir autorización de dependencias WebGL si hace falta).
