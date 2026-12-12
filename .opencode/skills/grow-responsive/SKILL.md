---
name: grow-responsive
description: Adaptación mobile-first de GROW a celulares, tablets y escritorio. Usar al maquetar o revisar pantallas en distintos tamaños.
---

# GROW — responsive

## Breakpoints

- Mobile-first. Breakpoints: **640 / 1024 / 1440**.
- 360–390px: una columna, statements de capítulo a 2.6–3rem, menú full-screen, tarjetas a ancho completo, barra fija de compra en detalle (`safe-area-inset-bottom`).
- 768px: grilla de 2 columnas, stepper vertical, carrusel táctil.
- 1024px+: grilla de 3, capítulos con texto a la izquierda, PurchaseCard sticky en detalle, admin en 2 columnas.
- 1440px+: contenedor 1200px centrado.

## Reglas duras

- Sin scroll horizontal en NINGÚN ancho (verificar con iframe de 360px, trampa conocida de pruebas).
- Targets táctiles ≥ 44×44px (nav, chips, botones, controles de cantidad).
- Efectos solo-hover desactivados en touch con `@media (hover: hover)`.
- `prefers-reduced-motion: reduce` desactiva el movimiento decorativo — sin excepciones.
- Fondos de partículas: máximo 2 por página y nunca en el mismo viewport; en móvil, gradiente estático.
- La barra fija del detalle nunca tapa contenido: `padding-bottom` compensado en el contenedor.

## Cómo verificar

1. Build OK.
2. Capturas o inspección en 360, 768, 1024 y 1440.
3. Navegación completa por teclado en cada tamaño.
4. Consola limpia en todos los anchos.
