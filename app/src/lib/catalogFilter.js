/**
 * Filtrado del catálogo, puro (sin imports de Supabase) para poder testearlo
 * con node --test. Un valor activo por tipo de filtro.
 */
export function filterProducts(products, filters = {}) {
  const categoryId = filters.category || null

  return products.filter((product) => {
    if (categoryId && product.categoryId !== categoryId) return false
    if (filters.use && filters.use !== "todas" && product.use !== filters.use) return false
    if (filters.level && product.level !== filters.level) return false
    if (filters.stock && product.stockStatus !== filters.stock) return false
    return true
  })
}
