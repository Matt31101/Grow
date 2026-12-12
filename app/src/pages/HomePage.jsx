import { lazy, Suspense, useRef } from "react"
import { Link } from "react-router-dom"
import SceneChapter from "../components/SceneChapter"
import RotatingBadge from "../components/RotatingBadge"
import StatementReveal from "../components/StatementReveal"
import PlantScene from "../components/plant/PlantScene"
import { useInView } from "../lib/useInView"
import { credentialFront, credentialBack, credentialStrap } from "../lib/credentialArt"
import { whatsappUrl } from "../lib/siteConfig"

const Lanyard = lazy(() => import("../components/reactbits/Lanyard/Lanyard"))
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
  const lanyardRef = useRef(null)
  const lanyardVisible = useInView(lanyardRef)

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

      {/* 01–04 — La planta se construye al bajar (raíces → tallo → hojas → cogollo) */}
      <PlantScene />

      {/* 05 — Cosechar: imagen a sangre que se expande al scrollear */}
      <section className="chapter chapter--harvest" id="cosechar" aria-label="Capítulo 05 — Cosechar">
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

      {/* El club: credencial 3D (Lanyard de React Bits, carga solo al verlo) */}
      <section className="club" aria-label="El club GROW">
        <div className="club__inner">
          <div className="club__copy">
            <p className="eyebrow eyebrow--dark">El club GROW</p>
            <h2 className="club__title">
              Tu credencial de <em>cultivador</em>.
            </h2>
            <p className="club__note">
              Arrastrala, lanzala, girala. La credencial 3D es nuestra promesa:
              asesoramiento de verdad para tu cultivo, de la semilla a la cosecha.
            </p>
            <a
              className="club__cta"
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
            >
              Pedir la mía por WhatsApp
            </a>
          </div>
          <div className="club__lanyard" ref={lanyardRef}>
            {lanyardVisible ? (
              <Suspense fallback={<div className="club__lanyard-loading" aria-hidden="true" />}>
                <Lanyard
                  frontImage={credentialFront()}
                  backImage={credentialBack()}
                  strapImage={credentialStrap()}
                  cardColor="#0e1710"
                  strapColor="#0e1710"
                  metal="gold"
                  finish="glossy"
                  breeze={0.6}
                />
              </Suspense>
            ) : null}
          </div>
        </div>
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
