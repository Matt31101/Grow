# MEMORY.md

Memoria de trabajo del proyecto. Se actualiza al cerrar cada etapa. No reemplaza a `docs/DECISIONES.md`.

## Estado actual

- **Etapa:** 2 de 8 cerrada — home cinematográfica con capítulos funcionando (commit pendiente de verificar con `git log`).
- **Instalado:** react, react-dom, vite 8.4.2, @vitejs/plugin-react. Sin dependencias nuevas (D-12).
- **Home:** 5 capítulos (00 Hero · 01 Germinar · 02 Vegetar · 03 Florecer · 04 Cosechar) con `SceneChapter`, statements que se revelan por palabras (`StatementReveal`), badge circular rotante por capítulo (`RotatingBadge`), partículas en hero y florecer (React Bits `Particles`), imagen expandible con `ScrollExpand` en cosechar y transición `GradualBlur` negro→marfil al bloque "El mundo práctico".
- **React Bits descargados del registro oficial** en `src/components/reactbits/`: `Particles`, `ScrollExpand`, `GradualBlur`, `Aurora` (todos `dependencies: []`). Props leídas de los archivos antes de integrar.
- **Verificado:** build OK (258KB js / 12KB css), consola limpia, sin scroll horizontal en 360px, scrub del ScrollExpand funciona, partículas se pausan fuera de viewport (lo maneja el componente).
- **Git:** repo inicializado en `grow/`, commit raíz `etapa-01`.
- **Dev server:** corriendo en `http://localhost:5173/`.

## Hechos estables

- Negocio: grow shop de cultivo de interior. Categorías base: semillas, fertilizantes, iluminación, carpas de cultivo, ventilación, sustratos, riego, herramientas.
- Venta: catálogo + asesoramiento por WhatsApp. Sin carrito ni pagos en la primera versión.
- Estados de producto: `disponible`, `bajo stock`, `agotado`.
- Consultas: solicitudes con estados `nueva`, `contactada`, `cerrada`.
- Marca: "GROW" (nombre de trabajo). Ciudad, WhatsApp, email y precios: placeholders en `siteConfig` hasta definición (D-02, D-03).

## Pendientes de negocio

1. Confirmar nombre definitivo, ciudad y contacto (D-02, D-03).
2. Confirmar si vende semillas y bajo qué normativa local; ajustar redacción legal (D-04).
3. Definir moneda y precios.
4. Fotos reales de productos (por ahora Unsplash/Pexels para la maqueta).

## Trampas conocidas (aprendidas en proyectos anteriores)

- `Particles` (React Bits): con `alphaParticles` las partículas quedan casi invisibles sobre fondo oscuro; no usarlo en este tema. Se auto-pausa fuera de viewport (IntersectionObserver + visibilitychange) — no hace falta envolverlo.
- `ScrollExpand`: en modo interno (`useWindowScroll` false) el track colapsa a 0 si el contenedor no tiene altura explícita. Usar `useWindowScroll` (D-14).
- Un espacio normal al final de un `<span>` inline-block colapsa y pega las palabras ("TODOCULTIVO"); usar `&nbsp;` dentro del span.
- `scrollIntoView` con `scroll-behavior: smooth` puede no llegar en capturas: para pruebas usar `document.documentElement.style.scrollBehavior='auto'` + instant.
- Insertar sin `.select()` desde `anon` falla si no hay grant de SELECT en la policy.
- Cambio de rol admin en `app_metadata` exige re-login para refrescar el JWT.
- `Intl.NumberFormat` puede devolver espacio duro; normalizar en tests.
- Rutas con lazy loading requieren redirect SPA en el hosting para recargas directas.
- PowerShell 5 agrega BOM con `Set-Content -Encoding utf8`; usar los tools de escritura del agente.
- reactbits.dev es una SPA: una ruta inventada devuelve HTTP 200 con HTML. Validar que la respuesta sea JSON real antes de usar un componente.
- Los componentes React Bits `JS-CSS` llegan en dos archivos (`.jsx` + `.css` hermano); guardar ambos.

## Próximo paso sugerido

Crear `specs/etapa-02-home-cinematica` y construir los capítulos 00–04 de la home con statements y fondos de partículas (decidir si se descarga un componente de React Bits del registro o se arma el fondo a mano en canvas/CSS; instalar `ogl`/`gsap` solo con autorización).
