import { createClient } from "@supabase/supabase-js"

/**
 * Cliente único de Supabase. Las credenciales viven en `.env.local`
 * (no se commitean). Si faltan variables, `hasSupabase` = false y la
 * web pública cae a los datos de respaldo (D-10); el admin nunca simula.
 */
const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

export const hasSupabase = Boolean(url && key)

export const supabase = hasSupabase ? createClient(url, key) : null
