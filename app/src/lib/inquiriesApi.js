import { supabase, hasSupabase } from "./supabaseClient"

/**
 * Consultas de interesados. La inserción pública no envía `status`:
 * la base lo fuerza a 'nueva' (check en la policy + default). El estado
 * del registro se gestiona en el panel admin (etapa-06).
 */

export async function createInquiry({ productId, name, phone, message = "", quantity = 1 }) {
  if (!hasSupabase) {
    throw new Error("SUPABASE_OFF")
  }
  const { error } = await supabase.from("inquiries").insert({
    product_id: productId,
    name,
    phone,
    message,
    quantity,
  })
  if (error) throw error
  return true
}
