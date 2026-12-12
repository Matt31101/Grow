import test from "node:test"
import assert from "node:assert/strict"
import { categories, products } from "../src/data/fallbackContent.js"

test("los slugs de productos son únicos", () => {
  const slugs = products.map((p) => p.slug)
  assert.equal(new Set(slugs).size, slugs.length)
})

test("todos los productos referencian una categoría válida", () => {
  const ids = new Set(categories.map((c) => c.id))
  for (const p of products) {
    assert.ok(ids.has(p.categoryId), `categoryId inválido en ${p.slug}`)
  }
})

test("los usos y niveles están dentro del catálogo válido", () => {
  const uses = new Set(["todas", "germinacion", "vegetativo", "floracion"])
  const levels = new Set(["principiante", "intermedio", "avanzado"])
  const stocks = new Set(["disponible", "bajo_stock", "agotado"])
  for (const p of products) {
    assert.ok(uses.has(p.use), `use inválido en ${p.slug}`)
    assert.ok(levels.has(p.level), `level inválido en ${p.slug}`)
    assert.ok(stocks.has(p.stockStatus), `stockStatus inválido en ${p.slug}`)
    assert.ok(p.price >= 0, `precio inválido en ${p.slug}`)
  }
})

test("specs en pares [etiqueta, valor]", () => {
  for (const p of products) {
    assert.ok(Array.isArray(p.specs), `specs no es array en ${p.slug}`)
    for (const pair of p.specs) {
      assert.equal(pair.length, 2, `spec sin par en ${p.slug}`)
    }
  }
})
