---
description: Implementar una feature en GROW siguiendo el flujo de etapas y documentación
agent: build
---

# Feature en GROW

1. Leer `AGENTS.md`, la skill `grow-maestro` y `MEMORY.md` para ubicar el estado actual.
2. Ubicar la etapa activa en `specs/etapa-XX/`; si la feature no está en ninguna etapa, proponer crear una etapa nueva desde `specs/_plantilla` antes de codear.
3. Escribir spec breve (objetivo, alcance, criterios de aceptación) y confirmar conmigo antes de implementar.
4. Implementar en tareas de 20–30 minutos marcadas en `tasks.md`.
5. Respetar las capas: `pages/` → `components/` → `lib/*Api.js` → Supabase.
6. Al cerrar: build OK, actualización de `MEMORY.md`, `docs/DECISIONES.md` si hubo decisiones, y commit `etapa-NN: descripción breve`.
