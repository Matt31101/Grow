import { useEffect, useMemo, useState } from "react"
import ProductCard from "../components/ProductCard"
import { filterProducts, getFilterOptions, listCategories, listProducts } from "../lib/productsApi"
import { useDocumentTitle } from "../lib/useDocumentTitle"
import "./CatalogoPage.css"

/** Un grupo de filtros como chips con borde; un activo por tipo. */
function FilterGroup({ name, label, options, value, onChange }) {
  return (
    <fieldset className="catalogo__group">
      <legend className="catalogo__legend">{label}</legend>
      <div className="catalogo__chips" role="group" aria-label={label}>
        <button
          type="button"
          className={`catalogo__chip ${value === null ? "is-active" : ""}`}
          aria-pressed={value === null}
          onClick={() => onChange(name, null)}
        >
          Todos
        </button>
        {options.map(([slug, text]) => (
          <button
            key={slug}
            type="button"
            className={`catalogo__chip ${value === slug ? "is-active" : ""}`}
            aria-pressed={value === slug}
            onClick={() => onChange(name, slug)}
          >
            {text}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export default function CatalogoPage() {
  useDocumentTitle(
    "GROW | Catálogo de cultivo",
    "Semillas, fertilizantes, iluminación, carpas, ventilación, sustratos y riego. Filtrá por categoría, uso, nivel y stock.",
  )
  const [filters, setFilters] = useState({ category: null, use: null, level: null, stock: null })
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState("loading")

  useEffect(() => {
    let active = true
    Promise.all([listCategories(), listProducts()]).then(([cats, prods]) => {
      if (!active) return
      setCategories(cats)
      setProducts(prods)
      setStatus("ready")
    })
    return () => {
      active = false
    }
  }, [])

  const results = useMemo(() => {
    if (status !== "ready") return []
    // los chips usan slug; el modelo usa category_id
    const resolved = { ...filters }
    if (filters.category) {
      resolved.category = categories.find((c) => c.slug === filters.category)?.id || "__ninguna__"
    }
    return filterProducts(products, resolved)
  }, [products, categories, filters, status])

  const options = getFilterOptions()
  const anyFilter = Object.values(filters).some(Boolean)
  const setFilter = (name, value) => setFilters((prev) => ({ ...prev, [name]: value }))
  const clearFilters = () => setFilters({ category: null, use: null, level: null, stock: null })

  return (
    <div className="catalogo">
      <header className="catalogo__head container">
        <p className="eyebrow">Catálogo</p>
        <h1 className="catalogo__title">
          Lo que realmente usamos y <em>recomendamos</em>.
        </h1>
        <p className="catalogo__note">
          {status === "ready"
            ? `${results.length} ${results.length === 1 ? "producto" : "productos"} en catálogo. Cualquier duda de armado: WhatsApp y te asesoramos.`
            : "Cargando catálogo…"}
        </p>
      </header>

      <div className="catalogo__filters container">
        <FilterGroup
          name="category"
          label="Categoría"
          options={categories.map((c) => [c.slug, c.name])}
          value={filters.category}
          onChange={setFilter}
        />
        <FilterGroup
          name="use"
          label="Uso"
          options={options.use}
          value={filters.use}
          onChange={setFilter}
        />
        <FilterGroup
          name="level"
          label="Nivel"
          options={options.level}
          value={filters.level}
          onChange={setFilter}
        />
        <FilterGroup
          name="stock"
          label="Stock"
          options={options.stock}
          value={filters.stock}
          onChange={setFilter}
        />
        {anyFilter ? (
          <button type="button" className="catalogo__reset" onClick={clearFilters}>
            Quitar filtros
          </button>
        ) : null}
      </div>

      {status !== "ready" ? (
        <p className="catalogo__status container" aria-live="polite">
          Cargando catálogo…
        </p>
      ) : results.length > 0 ? (
        <ul className="catalogo__grid container">
          {results.map((product) => (
            <li key={product.id}>
              <ProductCard
                product={product}
                category={categories.find((c) => c.id === product.categoryId)}
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className="catalogo__empty container">
          <p>No encontramos productos con esa combinación.</p>
          <button type="button" onClick={clearFilters}>
            Quitar filtros
          </button>
        </div>
      )}
    </div>
  )
}
