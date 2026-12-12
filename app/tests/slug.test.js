import test from "node:test"
import assert from "node:assert/strict"
import { slugify } from "../src/lib/slug.js"

test("slugify minúsculas con guiones", () => {
  assert.equal(slugify("Carpa de cultivo 120×120"), "carpa-de-cultivo-120x120")
})

test("slugify quita acentos", () => {
  assert.equal(slugify("Fertilizante de Floración"), "fertilizante-de-floracion")
})

test("slugify recorta guiones de los bordes", () => {
  assert.equal(slugify("--Hola mundo--"), "hola-mundo")
})
