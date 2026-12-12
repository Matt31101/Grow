import { supabase, hasSupabase } from "./supabaseClient"

/**
 * Única puerta admin a Supabase. Sin fallback simulado: si falla, lanza
 * y la UI muestra el error (el admin nunca trabaja con datos inventados).
 */

function assertReady() {
  if (!hasSupabase) throw new Error("SUPABASE_OFF")
}

/** Convierte texto "Etiqueta: valor" por línea en jsonb [{label, value}]. */
export function parseSpecs(text) {
  return String(text || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const idx = line.indexOf(":")
      return {
        label: (idx > -1 ? line.slice(0, idx) : "Dato").trim(),
        value: (idx > -1 ? line.slice(idx + 1) : line).trim(),
      }
    })
}

/** Convierte jsonb [{label, value}] a texto editable. */
export function specsToText(specs = []) {
  return specs.map((s) => `${s.label}: ${s.value}`).join("\n")
}

function toRow(product) {
  return {
    name: product.name,
    slug: product.slug,
    brand: product.brand,
    category_id: product.categoryId,
    use: product.use,
    level: product.level,
    price: product.price,
    stock_status: product.stockStatus,
    specs: product.specs,
    images: product.images || [],
    description: product.description,
    is_featured: product.isFeatured,
    is_active: product.isActive,
    highlight: product.highlight || "",
  }
}

export async function listProductsAdmin() {
  assertReady()
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("name")
  if (error) throw error
  return data
}

export async function createProduct(product) {
  assertReady()
  const { data, error } = await supabase.from("products").insert(toRow(product)).select().single()
  if (error) throw error
  return data
}

export async function updateProduct(id, product) {
  assertReady()
  const { error } = await supabase.from("products").update(toRow(product)).eq("id", id)
  if (error) throw error
}

export async function setProductStock(id, stockStatus) {
  assertReady()
  const { error } = await supabase.from("products").update({ stock_status: stockStatus }).eq("id", id)
  if (error) throw error
}

export async function deleteProduct(id) {
  assertReady()
  const { error } = await supabase.from("products").delete().eq("id", id)
  if (error) throw error
}

export async function listInquiriesAdmin() {
  assertReady()
  const { data, error } = await supabase
    .from("inquiries")
    .select("*, products(name)")
    .order("created_at", { ascending: false })
  if (error) throw error
  return data
}

export async function setInquiryStatus(id, status) {
  assertReady()
  const { error } = await supabase.from("inquiries").update({ status }).eq("id", id)
  if (error) throw error
}
