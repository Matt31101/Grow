---
name: grow-docs-git
description: Documentación y control de versiones de GROW, README, variables de entorno, commits y etapas. Usar al documentar el proyecto o guardar cambios en Git.
---

# GROW — documentación y Git

## Documentación viva

- `AGENTS.md` — reglas operativas; actualizar si cambia una regla no negociable o el mapa del código.
- `MEMORY.md` — al cerrar cada etapa: estado, trampas nuevas, próximo paso.
- `docs/DECISIONES.md` — toda dependencia nueva, cambio de negocio o técnica relevante (agregar, nunca borrar).
- `docs/SUPABASE.md` — cada tabla/policy nueva, proyecto y pruebas de seguridad.
- `docs/REFERENCIAS.md` — referencia visual del reel; actualizar solo si cambia la dirección de arte.
- `specs/etapa-XX/` — spec, plan y tasks por etapa (usar `specs/_plantilla`).

## Commits

- Formato: `etapa-N: descripción breve` (una etapa = un commit funcional).
- Fuera de etapa (fix puntual): `fix: descripción` o `docs: descripción`.
- No commitear: `.env.local`, `dist/`, `node_modules/` (ver `.gitignore`).
- Archivos de texto en UTF-8 sin BOM.
- En Windows, git avisará conversión LF→CRLF: es normal, no "arreglar" line endings a mano.

## Variables de entorno

- `app/.env.local` (gitignored): `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_SITE_URL` (dominio real para robots/sitemap), `VITE_BASE_PATH` (subruta si el hosting lo exige; vacío en dominio propio o Netlify).
- Nunca commitear credenciales ni `service_role`.
- Los placeholders de negocio van en `src/lib/siteConfig.js`, no en env.

## Etiquetas para el deploy

- El dominio placeholder es `grow.uy` (D-02). Al confirmar el dominio real: actualizar `VITE_SITE_URL`, `robots.txt`, `sitemap.xml` y el JSON-LD en una sola pasada.
