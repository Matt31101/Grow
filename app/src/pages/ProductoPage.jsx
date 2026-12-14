import { Link, useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import ProductGallery from "../components/ProductGallery"
import PurchaseCard from "../components/PurchaseCard"
import AdvisorCard from "../components/AdvisorCard"
import ProductCard from "../components/ProductCard"
import { findProductBySlug, relatedProducts, listCategories } from "../lib/productsApi"
import { productImages } from "../lib/placeholder"
import { productArt } from "../lib/productArt"
import { formatPrice } from "../lib/format"
import { siteConfig, whatsappUrl } from "../lib/siteConfig"
import { useDocumentTitle } from "../lib/useDocumentTitle"
import "./ProductoPage.css"

const useLabels = {
  todas: "Todas las fases",
  germinacion: "Germinación",
  vegetativo: "Vegetativo",
  floracion: "Floración",
}

const levelLabels = {
  principiante: "Principiante",
  intermedio: "Intermedio",
  avanzado: "Avanzado",
}

const howToByUse = {
  germinacion: [
    "Humedecé el sustrato hasta que esté húmedo, no empapado.",
    "Sembrá a 5–10 mm de profundidad y tapá con luz indirecta.",
    "Mantené 22–26 °C hasta ver el brote (2–5 días).",
  ],
  vegetativo: [
    "Colgá el equipo a la altura del dosel y repartí la cobertura.",
    "Programá 18 h de luz y 6 de oscuridad.",
    "Medí clima y consumo con el higrómetro desde el día uno.",
  ],
  floracion: [
    "Pasá la nutrición de floración desde la segunda semana.",
    "Bajá la humedad objetivo a 45–55% para evitar hongos.",
    "Cortá, secá y curá con paciencia: la cosecha no se apura.",
  ],
  todas: [
    "Definí tu espacio: medidas, ventilación y electricidad.",
    "Armá el kit según tu nivel y anotá cada compra.",
    "Seguí el calendario y registrá cada riego.",
  ],
}

export default function ProductoPage() {
  const { slug } = useParams()
  const [state, setState] = useState({ status: "loading", product: null, related: [], categories: [] })

  useEffect(() => {
    let active = true
    setState({ status: "loading", product: null, related: [], categories: [] })

    findProductBySlug(slug).then((product) => {
      if (!active) return
      if (!product) {
        setState({ status: "notfound", product: null, related: [], categories: [] })
        return
      }
      Promise.all([listCategories(), relatedProducts(product)]).then(([categories, related]) => {
        if (!active) return
        setState({ status: "ready", product, related: related || [], categories })
      })
    })

    return () => {
      active = false
    }
  }, [slug])

  useDocumentTitle(
    state.product ? `${state.product.name} | GROW` : "GROW | Catálogo",
    state.product
      ? `Ficha técnica, precio y stock de ${state.product.name}. Consultá por WhatsApp y te lo llevamos.`
      : undefined,
  )

  if (state.status === "loading") {
    return (
      <div className="producto">
        <p className="catalogo__status container" aria-live="polite">
          Cargando producto…
        </p>
      </div>
    )
  }

  if (state.status === "notfound" || !state.product) {
    return (
      <div className="producto producto--empty">
        <p className="eyebrow">404</p>
        <h1 className="producto__title">Ese producto no existe (todavía).</h1>
        <Link className="producto__back" to="/catalogo">
          Volver al catálogo
        </Link>
      </div>
    )
  }

  const product = state.product
  const category = state.categories.find((c) => c.id === product.categoryId) || null
  const art = productArt[product.slug]
  const images =
    product.images && product.images.length > 0
      ? product.images
      : art
        ? [art]
        : productImages(category?.slug, product.brand)
  const isOut = product.stockStatus === "agotado"
  const related = state.related

  return (
    <div className="producto">
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          url: `${siteConfig.siteUrl}/catalogo/${product.slug}`,
          sku: product.id,
          brand: { "@type": "Brand", name: product.brand },
          description: product.description,
          image: images.slice(0, 3),
          offers: {
            "@type": "Offer",
            price: product.price,
            priceCurrency: product.currency || "UYU",
            itemCondition: "https://schema.org/NewCondition",
            availability: isOut
              ? "https://schema.org/OutOfStock"
              : "https://schema.org/InStock",
          },
        })}
      </script>
      <div className="container producto__layout">
        <div className="producto__main">
          <nav className="producto__breadcrumb" aria-label="Ruta">
            <Link to="/catalogo">Catálogo</Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">{product.name}</span>
          </nav>

          <header className="producto__head">
            <p className="eyebrow producto__category">
              {category?.name} · {product.brand}
            </p>
            <h1 className="producto__title">{product.name}</h1>
            <ul className="producto__chips">
              <li>{useLabels[product.use]}</li>
              <li>{levelLabels[product.level]}</li>
              {product.highlight ? <li>{product.highlight}</li> : null}
              {isOut ? <li className="producto__chips-out">Agotado</li> : null}
            </ul>
          </header>

          <ProductGallery images={images} alt={product.name} isOut={isOut} />

          <section className="producto__block" aria-label="Descripción">
            <h2 className="producto__subtitle">Qué es y por qué lo recomendamos</h2>
            <p>{product.description}</p>
            <p>
              Lo vendemos porque pasa por nuestras manos antes que por las tuyas.
              Si no queda claro algo del armado, el asesor lo explica por WhatsApp
              sin vueltas.
            </p>
          </section>

          <section className="producto__block" aria-label="Ficha técnica">
            <h2 className="producto__subtitle">Ficha técnica</h2>
            <dl className="producto__specs">
              {product.specs.map(([label, value]) => (
                <div key={label} className="producto__spec">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="producto__block" aria-label="Cómo se usa">
            <h2 className="producto__subtitle">Cómo se usa</h2>
            <ol className="producto__steps">
              {howToByUse[product.use].map((step, i) => (
                <li key={step}>
                  <span className="producto__step-index" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </section>

          <section className="producto__block" aria-label="Relacionados">
            <h2 className="producto__subtitle">Va bien con esto</h2>
            <ul className="producto__related">
              {related.map((p) => (
                <li key={p.id}>
                  <ProductCard
                    product={p}
                    category={state.categories.find((c) => c.id === p.categoryId) || null}
                  />
                </li>
              ))}
            </ul>
          </section>

          <AdvisorCard />
        </div>

        <div className="producto__side">
          <PurchaseCard product={product} />
        </div>
      </div>

      {/* Barra fija en móvil: precio + WhatsApp */}
      <div className="producto__bar">
        <span className="producto__bar-price">{formatPrice(product.price)}</span>
        <a
          className="producto__bar-cta"
          href={whatsappUrl(product.name)}
          target="_blank"
          rel="noreferrer"
        >
          {isOut ? "Consultar reposición" : "Consultar stock"}
        </a>
      </div>
    </div>
  )
}
