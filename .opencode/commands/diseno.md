---
description: Diseñar una pantalla o sección nueva de GROW respetando la estructura cinematográfica
agent: build
---

# Diseño de pantalla/sección en GROW

1. Leer `docs/REFERENCIAS.md` y la skill `grow-referencias` antes de decidir nada.
2. Identificar si la sección pertenece al **mundo narrativo** (negro, partículas, statement + una acción) o al **mundo práctico** (marfil, producto, datos tabulares).
3. Proponer: jerarquía, statement o título (4–7 palabras si es capítulo), fondo, y los componentes de React Bits a usar (con dependencias).
4. Pedir autorización para cualquier dependencia nueva antes de instalar.
5. Implementar responsive-first: 360 / 768 / 1024 / 1440, `prefers-reduced-motion` incluido.
6. Verificar con `npm run build` y probar en el navegador antes de cerrar.
