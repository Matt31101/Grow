---
description: Revisar y refactorizar el código de GROW, errores, nombres, capas y rendimiento
agent: build
---

# Revisión de código en GROW

1. Pedir el alcance (archivo, etapa o commit) y leer el código relevante con contexto.
2. Checklist:
   - Capas respetadas (páginas no llaman a Supabase directo; nada de `service_role`).
   - Datos de marca solo desde `siteConfig`; precios solo vía `lib/format.js`.
   - Nombres PascalCase/camelCase; un componente por archivo con su CSS homónimo.
   - Accesibilidad: labels, foco visible, Escape en overlays, `prefers-reduced-motion`.
   - RLS y policies intactas si se tocó backend; `docs/SUPABASE.md` actualizado.
   - React Bits: código descargado del registro, props reales, sin código de memoria.
3. Propponer cambios puntuales (no reescribir archivos completos) y explicar cada uno en lenguaje simple.
4. Verificar con `npm run build` y, si hay pruebas, ejecutarlas.
5. Actualizar `MEMORY.md` si se resolvieron trampas conocidas o se encontraron nuevas.
