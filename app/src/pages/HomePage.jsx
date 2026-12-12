import { siteConfig, whatsappUrl } from "../lib/siteConfig"
import "./HomePage.css"

/**
 * Home placeholder de etapa-01.
 * Los capítulos cinematográficos (partículas, statements, badges) llegan en etapa-02.
 */
export default function HomePage() {
  return (
    <section className="home" aria-label="Presentación">
      <p className="eyebrow eyebrow--dark home__eyebrow">
        Grow shop · {siteConfig.city}
      </p>

      <h1 className="home__statement">
        Todo cultivo empieza con una <em>semilla</em>.
      </h1>

      <p className="home__note">
        Estructura base lista (etapa 01). Los capítulos narrativos, partículas y
        catálogo se construyen en las próximas etapas — ver <code>PROMPT-DISENO.md</code>.
      </p>

      <a className="home__cta" href={whatsappUrl()}>
        Escribinos por WhatsApp
      </a>
    </section>
  )
}
