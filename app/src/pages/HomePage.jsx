import { Link } from "react-router-dom"
import SceneChapter from "../components/SceneChapter"
import RotatingBadge from "../components/RotatingBadge"
import StatementReveal from "../components/StatementReveal"
import { useDocumentTitle } from "../lib/useDocumentTitle"
import Particles from "../components/reactbits/Particles/Particles"
import ScrollExpand from "../components/reactbits/ScrollExpand/ScrollExpand"
import GradualBlur from "../components/reactbits/GradualBlur/GradualBlur"
import { siteConfig } from "../lib/siteConfig"
import "./HomePage.css"

/* SVG placeholder a 21:9 para el capítulo de cosecha hasta tener fotos reales (D-09). */
const cosechaSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="2100" height="900">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0e1710"/>
      <stop offset="0.6" stop-color="#12301c"/>
      <stop offset="1" stop-color="#080d09"/>
    </linearGradient>
    <radialGradient id="h" cx="0.5" cy="0.15" r="0.8">
      <stop offset="0" stop-color="#d99a3d" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#d99a3d" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="2100" height="900" fill="url(#g)"/>
  <rect width="2100" height="900" fill="url(#h)"/>
</svg>`
const cosechaSrc = `data:image/svg+xml,${encodeURIComponent(cosechaSvg)}`

export default function HomePage() {
  useDocumentTitle(
    "GROW | Grow shop de cultivo en Uruguay",
    "Grow shop de cultivo de interior: semillas, fertilizantes, iluminación, carpas y riego, asesorado por gente que cultiva. Consultá por WhatsApp.",
  )

  const storeJsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: "GROW",
    description: "Grow shop de cultivo de interior en Uruguay",
    url: "https://grow.uy/",
    areaServed: "Uruguay",
  }

  return (
    <>
      <script type="application/ld+json">{JSON.stringify(storeJsonLd)}</script>
      {/* 00 — Hero */}
      <SceneChapter
        id="inicio"
        index="00"
        label={`Grow shop · ${siteConfig.city}`}
        statement="Todo cultivo empieza con una *semilla*."
        text="Semillas, fertilizantes, iluminación, carpas y riego, elegidos por gente que cultiva. Armamos tu kit y te acompañamos de la semilla a la cosecha."
        action={<RotatingBadge to="/catalogo" label="Ver kits">Ver kits</RotatingBadge>}
        background={
          <Particles
            particleCount={200}
            particleSpread={10}
            speed={0.1}
            particleColors={["#cfe0d2", "#f6f5ef", "#d99a3d"]}
            particleBaseSize={100}
            sizeRandomness={1}
            glow={0.6}
            twinkle={0.4}
            drift="up"
            driftSpeed={0.5}
            moveParticlesOnHover={false}
            clickBurst={false}
            disableRotation
          />
        }
      />

      {/* 01 — Germinar */}
      <SceneChapter
        id="germinar"
        index="01"
        label="Germinar"
        statement="Todo nace en el *sustrato*."
        text="Tierra viva, bandejas y el kit de arranque que usamos nosotros: germinación sin drama y calendario de riego desde el día uno."
        action={<RotatingBadge to="/catalogo" label="Kit de arranque">Kit de arranque</RotatingBadge>}
        background={<div className="chapter__gradient chapter__gradient--sage" />}
      />

      {/* 02 — Vegetar */}
      <SceneChapter
        id="vegetar"
        index="02"
        label="Vegetar"
        statement="La luz es la *receta*."
        text="LED con espectro y ciclo por fase: 18 horas de luz, 6 de oscuridad, y el consumo bien medido en la factura."
        action={<RotatingBadge to="/catalogo" label="Ver iluminación">Ver iluminación</RotatingBadge>}
        background={<div className="chapter__gradient chapter__gradient--light" />}
      />

      {/* 03 — Florecer */}
      <SceneChapter
        id="florecer"
        index="03"
        label="Florecer"
        statement="Acá se define la *cosecha*."
        text="Nutrición de floración, extracción de aire y control de humedad. El último tramo es donde se gana o se pierde el cultivo."
        action={<RotatingBadge to="/catalogo" label="Nutrición y aire">Nutrición y aire</RotatingBadge>}
        background={
          <Particles
            particleCount={140}
            particleSpread={12}
            speed={0.16}
            particleColors={["#d99a3d", "#e0731c", "#cfe0d2"]}
            particleBaseSize={80}
            sizeRandomness={1.3}
            glow={0.7}
            twinkle={0.5}
            drift="up"
            driftSpeed={0.8}
            moveParticlesOnHover={false}
            clickBurst={false}
            disableRotation
          />
        }
      />

      {/* 04 — Cosechar: imagen a sangre que se expande al scrollear */}
      <section className="chapter chapter--harvest" id="cosechar" aria-label="Capítulo 04 — Cosechar">
        <div className="chapter__inner">
          <p className="eyebrow eyebrow--dark chapter__label">04 — Cosechar</p>
          <StatementReveal className="chapter__statement chapter__statement--harvest">
            Menos del *1%* de las semillas llega a cosecha.
          </StatementReveal>
          <p className="chapter__text">Y las que llegan, valen el viaje.</p>
        </div>

        <ScrollExpand
          src={cosechaSrc}
          alt="Interior de cultivo iluminado en verde y ámbar (imagen de reemplazo)"
          title="El momento que empezó con una semilla."
          scrollHint="Seguí bajando"
          overlayScrim={0.4}
          useWindowScroll
        />

        <GradualBlur
          position="bottom"
          target="parent"
          height="8rem"
          strength={2.5}
          tint="rgba(246, 245, 239, 0.4)"
          opacity={0.8}
        />
      </section>

      {/* Transición al mundo práctico (marfil). El detalle llega en etapa-04. */}
      <section className="practical" id="catalogo" aria-label="Catálogo">
        <div className="practical__inner">
          <p className="eyebrow">El mundo práctico</p>
          <h2 className="practical__title">
            La <em>historia</em> sigue en el catálogo.
          </h2>
          <p className="practical__note">
            Filtros por categoría, uso y nivel; detalle de producto con ficha técnica
            y consultas por WhatsApp.
          </p>
          <Link className="practical__cta" to="/catalogo">
            Ver catálogo completo
          </Link>
        </div>
      </section>
    </>
  )
}
