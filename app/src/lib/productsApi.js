import { categories, products, filterOptions } from "../data/fallbackContent"

/**
 * Única puerta a los datos del catálogo. Hoy lee `fallbackContent.js`;
 * en etapa-05 se reemplaza por Supabase sin tocar las páginas (misma firma).
 */

export function listCategories() {
  return categories
}

export function listProducts() {
  return products
}

export function getFilterOptions() {
  return filterOptions
}

/**
 * Filtros combinables, un valor activo por tipo:
 * { category: "carpas" | null, use: "floracion" | null, level: ..., stock: ... }
 */
export function filterProducts(filters = {}) {
  const bySlug = new Map(categories.map((c) => [c.slug, c.id]))
  const categoryId = filters.category ? bySlug.get(filters.category) : null

  return products.filter((product) => {
    if (categoryId && product.categoryId !== categoryId) return false
    if (filters.use && filters.use !== "todas" && product.use !== filters.use) return false
    if (filters.level && product.level !== filters.level) return false
    if (filters.stock && product.stockStatus !== filters.stock) return false
    return true
  })
}

export function findProductBySlug(slug) {
  return products.find((product) => product.slug === slug) || null
}

export function relatedProducts(product, limit = 3) {
  if (!product) return []
  const matches = products.filter(
    (p) => p.id !== product.id && (p.use === product.use || p.categoryId === product.categoryId),
  )
  // Completar con otros productos si la coincidencia directa da pocos
  const rest = products.filter((p) => p.id !== product.id && !matches.includes(p))
  return [...matches, ...rest].slice(0, limit)
}
