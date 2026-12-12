import test from "node:test"
import assert from "node:assert/strict"
import { filterProducts } from "../src/lib/catalogFilter.js"

const products = [
  { id: "1", categoryId: "cat-a", use: "vegetativo", level: "principiante", stockStatus: "disponible" },
  { id: "2", categoryId: "cat-b", use: "floracion", level: "intermedio", stockStatus: "bajo_stock" },
  { id: "3", categoryId: "cat-a", use: "floracion", level: "avanzado", stockStatus: "agotado" },
]

test("sin filtros devuelve todo", () => {
  assert.equal(filterProducts(products, {}).length, 3)
})

test("filtra por categoría", () => {
  const out = filterProducts(products, { category: "cat-a" })
  assert.deepEqual(out.map((p) => p.id), ["1", "3"])
})

test("los filtros combinan", () => {
  const out = filterProducts(products, { use: "floracion", level: "intermedio" })
  assert.deepEqual(out.map((p) => p.id), ["2"])
})

test("sin resultados cuando nada coincide", () => {
  assert.equal(filterProducts(products, { category: "cat-c" }).length, 0)
})

test("use 'todas' no filtra", () => {
  assert.equal(filterProducts(products, { use: "todas" }).length, 3)
})
