import { useEffect, useMemo, useState } from "react"
import {
  createProduct,
  deleteProduct,
  listProductsAdmin,
  setProductStock,
  updateProduct,
  parseSpecs,
  specsToText,
} from "../../lib/adminApi"
import { listCategories } from "../../lib/productsApi"
import { slugify } from "../../lib/slug"
import { formatPrice } from "../../lib/format"
import "./AdminProductsPage.css"

const stockLabels = {
  disponible: "En stock",
  bajo_stock: "Bajo stock",
  agotado: "Agotado",
}

const emptyForm = {
  name: "",
  slug: "",
  brand: "",
  categoryId: "",
  use: "todas",
  level: "principiante",
  price: "",
  stockStatus: "disponible",
  highlight: "",
  description: "",
  specsText: "",
  imagesText: "",
  isFeatured: false,
  isActive: true,
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [status, setStatus] = useState("loading")
  const [editing, setEditing] = useState(null) // null | {id?, ...form}
  const [formError, setFormError] = useState(null)
  const [saving, setSaving] = useState(false)
  const [confirmingDelete, setConfirmingDelete] = useState(null)
  const [notice, setNotice] = useState(null)

  useEffect(() => {
    let active = true
    Promise.all([listProductsAdmin(), listCategories()]).then(([prods, cats]) => {
      if (!active) return
      setProducts(prods)
      setCategories(cats)
      setStatus("ready")
    })
    return () => {
      active = false
    }
  }, [])

  const categoryName = useMemo(
    () => new Map(categories.map((c) => [c.id, c.name])),
    [categories],
  )

  function startCreate() {
    setEditing({ ...emptyForm, categoryId: categories[0]?.id || "" })
    setFormError(null)
  }

  function startEdit(row) {
    setEditing({
      id: row.id,
      name: row.name,
      slug: row.slug,
      brand: row.brand,
      categoryId: row.category_id,
      use: row.use,
      level: row.level,
      price: row.price,
      stockStatus: row.stock_status,
      highlight: row.highlight || "",
      description: row.description,
      specsText: specsToText(row.specs),
      imagesText: (row.images || []).join("\n"),
      isFeatured: row.is_featured,
      isActive: row.is_active,
    })
    setFormError(null)
  }

  function setField(name, value) {
    setEditing((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSave(event) {
    event.preventDefault()
    if (saving) return
    // validación visible
    if (editing.name.trim().length < 2) return setFormError("El nombre es muy corto.")
    if (!editing.categoryId) return setFormError("Elegí una categoría.")
    const price = Number(editing.price)
    if (Number.isNaN(price) || price < 0) return setFormError("El precio debe ser un número ≥ 0.")

    const payload = {
      ...editing,
      slug: editing.slug.trim() ? slugify(editing.slug) : slugify(editing.name),
      price,
      specs: parseSpecs(editing.specsText),
      images: editing.imagesText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
    }
    setSaving(true)
    setFormError(null)
    try {
      if (editing.id) {
        await updateProduct(editing.id, payload)
        setNotice("Producto actualizado.")
      } else {
        await createProduct(payload)
        setNotice("Producto creado.")
      }
      setProducts(await listProductsAdmin())
      setEditing(null)
    } catch (e) {
      setFormError(`No se pudo guardar: ${String(e.message || e)}`)
    }
    setSaving(false)
  }

  async function handleStock(id, stockStatus) {
    try {
      await setProductStock(id, stockStatus)
      setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, stock_status: stockStatus } : p)))
      setNotice("Stock actualizado.")
    } catch (e) {
      setNotice(`Error al cambiar stock: ${String(e.message || e)}`)
    }
  }

  async function handleDelete(id) {
    try {
      await deleteProduct(id)
      setProducts((prev) => prev.filter((p) => p.id !== id))
      setNotice("Producto eliminado.")
      setConfirmingDelete(null)
    } catch (e) {
      setNotice(`Error al eliminar: ${String(e.message || e)}`)
    }
  }

  return (
    <section className="admin-products">
      <header className="admin-products__head">
        <h1 className="admin-products__title">Productos</h1>
        {notice ? (
          <p className="admin-products__notice" aria-live="polite">
            {notice}
          </p>
        ) : null}
        {editing === null ? (
          <button type="button" className="admin-cta" onClick={startCreate}>
            + Nuevo producto
          </button>
        ) : null}
      </header>

      {editing ? (
        <form className="admin-products__form" onSubmit={handleSave}>
          <h2 className="admin-products__subtitle">
            {editing.id ? "Editar producto" : "Nuevo producto"}
          </h2>
          <div className="admin-products__fields">
            <label>
              Nombre
              <input value={editing.name} onChange={(e) => setField("name", e.target.value)} required />
            </label>
            <label>
              Slug
              <input
                value={editing.slug}
                placeholder="se genera del nombre"
                onChange={(e) => setField("slug", e.target.value)}
              />
            </label>
            <label>
              Marca
              <input value={editing.brand} onChange={(e) => setField("brand", e.target.value)} required />
            </label>
            <label>
              Categoría
              <select value={editing.categoryId} onChange={(e) => setField("categoryId", e.target.value)}>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Uso
              <select value={editing.use} onChange={(e) => setField("use", e.target.value)}>
                <option value="todas">Todas las fases</option>
                <option value="germinacion">Germinación</option>
                <option value="vegetativo">Vegetativo</option>
                <option value="floracion">Floración</option>
              </select>
            </label>
            <label>
              Nivel
              <select value={editing.level} onChange={(e) => setField("level", e.target.value)}>
                <option value="principiante">Principiante</option>
                <option value="intermedio">Intermedio</option>
                <option value="avanzado">Avanzado</option>
              </select>
            </label>
            <label>
              Precio (UYU)
              <input
                type="number"
                min="0"
                value={editing.price}
                onChange={(e) => setField("price", e.target.value)}
                required
              />
            </label>
            <label>
              Stock
              <select value={editing.stockStatus} onChange={(e) => setField("stockStatus", e.target.value)}>
                <option value="disponible">Disponible</option>
                <option value="bajo_stock">Bajo stock</option>
                <option value="agotado">Agotado</option>
              </select>
            </label>
            <label>
              Dato destacado
              <input
                value={editing.highlight}
                placeholder="150W · 2×2 pies · dimerizable"
                onChange={(e) => setField("highlight", e.target.value)}
              />
            </label>
            <label className="admin-products__check">
              <input
                type="checkbox"
                checked={editing.isFeatured}
                onChange={(e) => setField("isFeatured", e.target.checked)}
              />
              Destacado
            </label>
            <label className="admin-products__check">
              <input
                type="checkbox"
                checked={editing.isActive}
                onChange={(e) => setField("isActive", e.target.checked)}
              />
              Activo (visible en la web)
            </label>
          </div>

          <label className="admin-products__area">
            Descripción
            <textarea
              rows="3"
              value={editing.description}
              onChange={(e) => setField("description", e.target.value)}
              required
            />
          </label>
          <label className="admin-products__area">
            URLs de imágenes (una por línea, opcional)
            <textarea
              rows="3"
              value={editing.imagesText}
              placeholder="https://…supabase.co/storage/v1/object/public/products/carpa-01.webp"
              onChange={(e) => setField("imagesText", e.target.value)}
            />
          </label>
          <label className="admin-products__area">
            Ficha técnica (una por línea: "Etiqueta: valor")
            <textarea
              rows="4"
              value={editing.specsText}
              onChange={(e) => setField("specsText", e.target.value)}
              placeholder={"Dimensiones: 120×120×200 cm\nLona: 600D mylar"}
            />
          </label>

          {formError ? (
            <p className="admin-products__error" role="alert">
              {formError}
            </p>
          ) : null}

          <div className="admin-products__actions">
            <button type="submit" className="admin-cta" disabled={saving}>
              {saving ? "Guardando…" : "Guardar"}
            </button>
            <button type="button" className="admin-cta admin-cta--ghost" onClick={() => setEditing(null)}>
              Cancelar
            </button>
          </div>
        </form>
      ) : null}

      {status !== "ready" ? (
        <p className="admin-products__status" aria-live="polite">
          Cargando productos…
        </p>
      ) : (
        <ul className="admin-products__list">
          {products.map((row) => (
            <li key={row.id} className="admin-products__row">
              <div className="admin-products__row-main">
                <p className="admin-products__row-name">{row.name}</p>
                <p className="admin-products__row-meta">
                  {categoryName.get(row.category_id)} · {row.brand} · {formatPrice(Number(row.price))}
                  {row.is_featured ? " · ★ destacado" : ""}
                  {row.is_active ? "" : " · inactivo"}
                </p>
              </div>

              <div className="admin-products__row-actions">
                <label className="admin-products__stock">
                  <span className="sr-only">Stock de {row.name}</span>
                  <select
                    value={row.stock_status}
                    onChange={(e) => handleStock(row.id, e.target.value)}
                  >
                    <option value="disponible">{stockLabels.disponible}</option>
                    <option value="bajo_stock">{stockLabels.bajo_stock}</option>
                    <option value="agotado">{stockLabels.agotado}</option>
                  </select>
                </label>
                <button type="button" className="admin-cta admin-cta--ghost" onClick={() => startEdit(row)}>
                  Editar
                </button>
                {confirmingDelete === row.id ? (
                  <button
                    type="button"
                    className="admin-cta admin-cta--danger"
                    onClick={() => handleDelete(row.id)}
                  >
                    ¿Seguro? Eliminar
                  </button>
                ) : (
                  <button type="button" className="admin-cta admin-cta--danger" onClick={() => setConfirmingDelete(row.id)}>
                    Eliminar
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
