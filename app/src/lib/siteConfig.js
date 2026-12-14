/**
 * Fuente única de datos de marca y contacto (D-02, D-03: placeholders).
 * Nunca repetir estos valores en componentes: importar de acá.
 */
const configuredSiteUrl = import.meta.env?.VITE_SITE_URL
const basePath = import.meta.env?.BASE_URL || "/"
const runtimeSiteUrl =
  typeof window !== "undefined" ? `${window.location.origin}${basePath}` : ""
const siteUrl = (configuredSiteUrl || runtimeSiteUrl || "https://grow.uy").replace(/\/+$/, "")

export const siteConfig = {
  brand: "GROW",
  tagline: "Grow shop de cultivo de interior",
  city: "Montevideo",
  country: "Uruguay",
  locale: "es-UY",
  currency: "UYU",
  siteUrl,
  whatsapp: {
    number: "59899123456", // solo dígitos, formato internacional, placeholder
    defaultMessage: "Hola, quiero asesoramiento para mi cultivo.",
  },
  email: "hola@grow.uy",
  instagram: "@grow.uy",
  legalNote: "Venta de insumos de cultivo. La compra de semillas se rige por la normativa local vigente.",
  foundedYear: 2026,
}

/** Mensaje de WhatsApp prellenado, opcionalmente por producto. */
export function whatsappUrl(productName) {
  const base = `https://wa.me/${siteConfig.whatsapp.number}`
  const text = productName
    ? `Hola, quiero consultar por el stock de "${productName}".`
    : siteConfig.whatsapp.defaultMessage
  return `${base}?text=${encodeURIComponent(text)}`
}
