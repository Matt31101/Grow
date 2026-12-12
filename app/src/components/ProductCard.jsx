import { Link } from "react-router-dom"
import { formatPrice } from "../lib/format"
import { productArt } from "../lib/productArt"
import { placeholderImage } from "../lib/placeholder"
import "./ProductCard.css"

const stockLabels = {
  disponible: "En stock",
  bajo_stock: "Bajo stock",
  agotado: "Agotado",
}

const stockClasses = {
  disponible: "product-card__stock--disponible",
  bajo_stock: "product-card__stock--bajo",
  agotado: "product-card__stock--agotado",
}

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

export default function ProductCard({ product, category }) {
  const href = `/catalogo/${product.slug}`
  const isOut = product.stockStatus === "agotado"
  const art = productArt[product.slug]

  return (
    <article className={`product-card ${isOut ? "product-card--out" : ""}`}>
      <Link className="product-card__media" to={href}>
        <img
          src={product.images?.[0] || art || placeholderImage(category?.slug, product.brand)}
          alt={`Foto de ${product.name}`}
          loading="lazy"
          width="800"
          height="600"
        />
        {product.isFeatured ? <span className="product-card__featured">Destacado</span> : null}
      </Link>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span className="product-card__chip">{category?.name}</span>
          <span className={`product-card__stock ${stockClasses[product.stockStatus]}`}>
            {stockLabels[product.stockStatus]}
          </span>
        </div>

        <h2 className="product-card__name">
          <Link to={href}>{product.name}</Link>
        </h2>
        <p className="product-card__brand">{product.brand}</p>

        <ul className="product-card__facts">
          <li>{useLabels[product.use]}</li>
          <li>{levelLabels[product.level]}</li>
          <li>{product.highlight}</li>
        </ul>

        <p className="product-card__price">{formatPrice(product.price)}</p>
      </div>
    </article>
  )
}
