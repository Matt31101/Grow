import { supabase, hasSupabase } from "./supabaseClient"
import { categories as localCategories, products as localProducts, filterOptions } from "../data/fallbackContent"

/**
 * Única puerta a los datos del catálogo. Lee de Supabase (anon) y, si no
 * hay configuración o falla, cae a `fallbackContent.js` (D-10). La firma
 * es async: las páginas cargan con useEffect.
 */

function normalizeCategory(row) {
  return { id: row.id, name: row.name, slug: row.slug, sortOrder: row.sort_order ?? 0 }
}

function normalizeProduct(row) {
  // specs en la base es [{label, value}]; el frontend usa pares [label, value]
  const specs = (row.specs || []).map((s) => [s.label, s.value])
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    brand: row.brand,
    categoryId: row.category_id,
    use: row.use,
    level: row.level,
    price: Number(row.price),
    currency: row.currency || "UYU",
    stockStatus: row.stock_status,
    specs,
    images: row.images || [],
    description: row.description,
    isFeatured: row.is_featured,
    highlight: row.highlight || "",
  }
}

export async function listCategories() {
  if (!hasSupabase) return localCategories
  try {
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("sort_order")
    if (error) throw error
    return data.map(normalizeCategory)
  } catch {
    return localCategories
  }
}

export async function listProducts() {
  if (!hasSupabase) return localProducts
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("is_active", true)
      .order("is_featured", { ascending: false })
      .order("name")
    if (error) throw error
    return data.map(normalizeProduct)
  } catch {
    return localProducts
  }
}

export function getFilterOptions() {
  return filterOptions
}

/**
 * Filtros combinables, un valor activo por tipo:
 * { category: "carpas" | null, use: "floracion" | null, level: ..., stock: ... }
 * Es pura: recibe la lista ya cargada.
 */
export function filterProducts(products, filters = {}) {
  const categoryId = filters.category ? filters.category : null

  return products.filter((product) => {
    if (categoryId && product.categoryId !== categoryId) return false
    if (filters.use && filters.use !== "todas" && product.use !== filters.use) return false
    if (filters.level && product.level !== filters.level) return false
    if (filters.stock && product.stockStatus !== filters.stock) return false
    return true
  })
}

export async function findProductBySlug(slug) {
  if (!hasSupabase) return localProducts.find((p) => p.slug === slug) || null
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("slug", slug)
      .maybeSingle()
    if (error) throw error
    return data ? normalizeProduct(data) : null
  } catch {
    return localProducts.find((p) => p.slug === slug) || null
  }
}

export async function relatedProducts(product, limit = 3) {
  if (!product) return []
  const all = await listProducts()
  const matches = all.filter(
    (p) => p.id !== product.id && (p.use === product.use || p.categoryId === product.categoryId),
  )
  // Completar con otros productos si la coincidencia directa da pocos
  const rest = all.filter((p) => p.id !== product.id && !matches.includes(p))
  return [...matches, ...rest].slice(0, limit)
}
