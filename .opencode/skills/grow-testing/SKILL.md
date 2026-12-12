---
name: grow-testing
description: Pruebas de GROW antes de cerrar una etapa, formularios, filtros, navegación, responsive, WhatsApp y performance. Usar al verificar funcionalidad o reportar errores.
---

# GROW — pruebas

## Cómo verificar

- Solo decir "listo" después de comprobar con comandos reales (`npm run build`) o pruebas manuales en el navegador.
- Probar cada pantalla en 360px, 768px y 1440px.

## Checklist manual por etapa

### Navegación
- [ ] Menú hamburguesa abre panel full-screen; Escape y click fuera lo cierran.
- [ ] Links de catálogo y detalle funcionan; recarga directa con slug funciona (SPA redirect).

### Home cinematográfica
- [ ] Los statements de cada capítulo se ven completos y legibles sobre las partículas.
- [ ] Cada capítulo tiene una sola acción visible y funcional.
- [ ] Los fondos WebGL se pausan fuera de viewport y hay fallback estático.
- [ ] Con `prefers-reduced-motion: reduce` la web es legible y navegable sin animaciones.

### Catálogo y detalle
- [ ] Filtros combinan y muestran estado vacío con acción de reset.
- [ ] Detalle: galería navegable, contador correcto, ficha técnica completa, relacionados relevantes.
- [ ] Estado `agotado` cambia el CTA a "Consultar por reposición".

### Formularios y WhatsApp
- [ ] Validaciones visibles con `<label>` y errores asociados.
- [ ] Botón WhatsApp abre wa.me con mensaje prellenado que incluye el producto.
- [ ] La consulta se guarda con `status = 'nueva'` (verificar en Supabase cuando esté conectado).

### Consola y quality gates
- [ ] Consola sin errores ni advertencias propias.
- [ ] Sin scroll horizontal en 360px; targets táctiles ≥ 44px.
- [ ] Lighthouse móvil: Performance ≥ 85, Accessibility ≥ 95, SEO ≥ 95.

## Al reportar errores

Reproducir primero, anotar pasos exactos, pantalla, ancho y consola. Corregir en la etapa activa; si toca backend, actualizar `docs/SUPABASE.md`.
