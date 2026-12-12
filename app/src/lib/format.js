const formatter = new Intl.NumberFormat("es-UY", {
  style: "currency",
  currency: "UYU",
  maximumFractionDigits: 0,
})

/** Formatea un precio (número entero) en la moneda de siteConfig. */
export function formatPrice(value) {
  if (typeof value !== "number" || Number.isNaN(value)) return ""
  return formatter.format(value)
}
