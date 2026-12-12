---
name: grow-figma
description: Conexión de Figma con GROW vía MCP y flujo para pasar un diseño de Figma a código. Usar al importar diseños, comparar la web con un mockup o pedir cambios visuales.
---

# GROW — Figma

## Cómo está conectado

- MCP `figma` en `C:\Users\Usuario\.config\opencode\opencode.json` apuntando al **Dev Mode MCP Server de Figma** (`http://127.0.0.1:3845/mcp`).
- Requisito: tener la **app de escritorio de Figma abierta** con el proyecto y activar en ella: Preferencias → **Enable Dev Mode MCP Server**. Sin la app abierta, el MCP no responde.
- Si el agente dice que no encuentra el servidor: abrir Figma Desktop y activar el setting, y reintentar.

## Alternativa con token (si el Dev Mode no alcanza)

1. En figma.com: Settings → Security → **Personal access tokens** → crear token (read-only).
2. Pasar el token al agente y cambiar el config a la variante local:
   ```json
   "figma": {
     "type": "local",
     "command": ["npx", "-y", "figma-developer-mcp", "--stdio"],
     "environment": { "FIGMA_API_KEY": "EL_TOKEN" }
   }
   ```
3. Reiniciar la sesión para que cargue el MCP nuevo.

## Flujo de trabajo diseño → código

1. Pedir al dueño el **link del frame** en Figma (con modo Dev seleccionado).
2. Con el MCP, extraer layout, tokens (colores, espaciados, tipografías) y tamaños de texto del frame.
3. Comparar contra los tokens del proyecto (`src/styles/tokens.css`): si Figma pide un color o radio nuevo, registrar la decisión en `docs/DECISIONES.md` antes de tocar tokens.
4. Implementar en CSS puro (sin librerías), responsive-first (360/768/1024/1440).
5. Verificar lado a lado: captura de la web vs el frame, ancho por ancho.
6. Nada de re-crear componentes de React Bits "a lo Figma": los efectos animados siguen las reglas de `grow-referencias`.

## Reglas

- Figma manda la estética, **no el stack**: nunca introducir Tailwind, librerías de UI ni inline styles por seguir el mockup.
- Los textos del diseño son contenido real: van a `siteConfig` o al seed, no hardcodeados en el JSX.
- Si un elemento del diseño no es accesible (contraste, foco), prevalece la accesibilidad: proponer el ajuste y anotarlo en DECISIONES.
