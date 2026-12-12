# Plan — etapa 01 base

Orden de implementación:

1. `npm install` en `app/` (bloquea todo lo demás).
2. `index.html` — idioma, título, meta description, fuentes (preconnect + preload display).
3. `src/styles/tokens.css` + `src/styles/global.css` (reemplazan a `styles.css`).
4. `src/lib/siteConfig.js`, `format.js`, `slug.js`.
5. `Header.jsx` + `MenuOverlay.jsx` + `Header.css`, `MenuOverlay.css`.
6. `Footer.jsx` + `Footer.css`.
7. `main.jsx` (importa nuevos estilos) + `HomePage.jsx` + `HomePage.css` (reemplaza `App.jsx` como composición mínima; App queda como shell de layout).
8. `build` + verificación manual (teclado, Escape, scroll, 360px).
9. `.gitignore` + `git init` + commit de etapa.
10. Actualizar `MEMORY.md`.

Archivos que se tocan: todos nuevos salvo `main.jsx`, `App.jsx` y `styles.css` (se renombra a la nueva estructura).

Dependencias del plan: ninguna nueva (solo las de `package.json`: react, react-dom, vite, plugin-react).
