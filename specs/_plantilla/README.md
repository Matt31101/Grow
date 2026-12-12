# Plantilla de etapa — specs/etapa-XX/

Copiar esta carpeta como `etapa-NN-nombre/` al arrancar una etapa nueva y completar los tres archivos.

## spec.md

- **Objetivo de la etapa:** (qué queda funcionando al cerrarla)
- **Alcance:** (incluye / no incluye)
- **Criterios de aceptación:** (lista marcable)
- **Riesgos y decisiones nuevas:** (si toca `docs/DECISIONES.md`, anotarlas)

## plan.md

Orden de implementación con dependencias (qué bloquea qué), archivos que se van a tocar y componentes nuevos.

## tasks.md

Tareas de 20–30 minutos, marcables:

```
- [ ] Tarea 1 — detalle
- [ ] Tarea 2 — detalle
```

Cerrar la etapa cuando: criterios de aceptación marcados, `npm run build` OK, documentación y `MEMORY.md` actualizados, commit `etapa-NN: descripción breve`.
