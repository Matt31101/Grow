# AGENTS.md

Guía operativa para agentes y personas que trabajen en este repositorio.

## Qué es este proyecto

Web pública y panel admin para **GROW**, un grow shop especializado en cultivo de interior (semillas, fertilizantes, iluminación, carpas, ventilación, sustratos, riego). React 19 + Vite, JavaScript, CSS puro, React Router (cuando haya rutas) y Supabase. La web pública sigue la estructura cinematográfica del reel de referencia (ver `docs/REFERENCIAS.md`): capítulos a pantalla completa con statements + catálogo y detalle de producto. Las consultas se guardan como solicitudes pendientes; no hay e-commerce con pago en la primera versión: el cierre de venta es por WhatsApp.

## Comandos

```bash
cd app
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/
npm run preview
npm test           # node --test tests/*.test.js
```

## Mapa del código

- `app/src/main.jsx` — punto de entrada.
- `app/src/App.jsx` — rutas y providers (cuando existan).
- `app/src/pages/` — una página por ruta; compone, no consulta Supabase directo.
- `app/src/components/` — presentacional y reutilizable; `admin/` para el panel; `reactbits/` para componentes de React Bits descargados.
- `app/src/lib/*Api.js` — única puerta a Supabase.
- `app/src/lib/siteConfig.js` — única fuente de datos de marca (nombre, ciudad, WhatsApp, email). Nunca repetirlos en componentes.
- `app/src/data/fallbackContent.js` — catálogo de respaldo (modo demo sin Supabase).
- `app/src/styles/` — `tokens.css` + `global.css` + CSS por componente.
- `supabase/` — migraciones y seed (cuando se aplique el backend).
- `docs/` — referencias, decisiones, producto y Supabase.
- `specs/etapa-XX/` — spec, plan y tareas por etapa (usar `specs/_plantilla`).

## Reglas que no se negocian

1. No usar `service_role` en el cliente, scripts, tests ni documentación con valor real.
2. Toda tabla nueva nace con RLS y policies explícitas; actualizar `docs/SUPABASE.md`.
3. El admin se valida con `app_metadata.role`, nunca con `user_metadata` ni estado de React.
4. No leer consultas desde el cliente público; la inserción pública siempre fuerza `status = 'nueva'`.
5. Datos de marca y contacto SOLO desde `src/lib/siteConfig.js`.
6. No agregar dependencias sin registrar la decisión en `docs/DECISIONES.md`.
7. No usar estilos inline; todo va en CSS.
8. Componentes de React Bits: solo desde el registro oficial, variante `JS-CSS`, nunca de memoria (ver `docs/REFERENCIAS.md`).
9. Accesibilidad: labels, foco visible, Escape en overlays, `prefers-reduced-motion`.
10. Estética sobria: nada de neón psicodélico ni hojas estampadas por todos lados.

## Convenciones

- Componentes y páginas en PascalCase; hooks y utilidades en camelCase.
- Un componente por archivo con su CSS homónimo.
- Rutas en español, slugs en minúsculas con guiones.
- Tablas y columnas en inglés (snake_case); textos de interfaz en español.
- Precios con `Intl.NumberFormat` desde `src/lib/format.js` (moneda a definir en `siteConfig`).
- Commits: `etapa-N: descripción breve` (una etapa = un commit funcional).
- No commitear `.env.local`, `dist/`, `node_modules/`.
- Archivos de texto en UTF-8 sin BOM.

## Flujo de trabajo

1. Leer este AGENTS.md, la skill `grow-maestro` y, si la tarea es visual, `docs/REFERENCIAS.md` + skill `grow-referencias` primero.
2. Leer la spec de la etapa activa en `specs/etapa-XX/`.
3. Implementar tareas de 20–30 minutos, marcándolas en `tasks.md`.
4. Verificar con comandos reales (`npm run build`, pruebas manuales) antes de decir que está listo.
5. Actualizar `MEMORY.md` y la documentación afectada en el mismo commit.
6. Si falta un dato de negocio, usar placeholder en `siteConfig` y registrarlo en `docs/DECISIONES.md`.

## Estado inicial

- Estructura base creada (`app/` con Vite + React 19). Sin rutas, sin Supabase.
- Prompt maestro en `PROMPT-DISENO.md` con la estructura cinematográfica aplicada.
- Marca, ciudad, WhatsApp y catálogo: placeholders hasta definición del negocio (ver `docs/producto.md`).
