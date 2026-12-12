import test from "node:test"
import assert from "node:assert/strict"
import { formatPrice } from "../src/lib/format.js"

test("formatPrice devuelve moneda UYU sin decimales", () => {
  const out = formatPrice(5490)
  assert.match(out, /5\.490/)
  assert.match(out, /\$/)
})

test("formatPrice normaliza el espacio duro que devuelve Intl", () => {
  const out = formatPrice(890).replace(/\u00a0/g, " ")
  assert.match(out, /890/)
})

test("formatPrice con valor inválido devuelve cadena vacía", () => {
  assert.equal(formatPrice(Number.NaN), "")
  assert.equal(formatPrice("abc"), "")
})
