/**
 * Imagen placeholder por categoría hasta tener fotos reales (D-09, D-13):
 * gradiente 4:3 en data URI, sobrio y en paleta del proyecto.
 * `variant` (0–2) rota la dirección del gradiente para simular varias tomas.
 */
const hues = {
  semillas: ["#cfe0d2", "#1a5c38"],
  fertilizantes: ["#d99a3d", "#e0731c"],
  iluminacion: ["#e0731c", "#0e1710"],
  carpas: ["#1a5c38", "#080d09"],
  ventilacion: ["#2e7a4f", "#cfe0d2"],
  sustratos: ["#1a5c38", "#d99a3d"],
  riego: ["#cfe0d2", "#2e7a4f"],
  herramientas: ["#ecebdf", "#1a5c38"],
}

const directions = [
  'x1="0" y1="0" x2="1" y2="1"',
  'x1="1" y1="0" x2="0" y2="1"',
  'x1="0" y1="1" x2="0" y2="0"',
]

export function placeholderImage(categorySlug, label = "", variant = 0) {
  const [from, to] = hues[categorySlug] || ["#cfe0d2", "#1a5c38"]
  const dir = directions[variant % directions.length]
  const safeLabel = String(label).replace(/[<>&"]/g, "")
  const tag = variant > 0 ? ` ${String(variant + 1).padStart(2, "0")}` : ""
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">
  <defs>
    <linearGradient id="g" ${dir}>
      <stop offset="0" stop-color="${from}"/>
      <stop offset="1" stop-color="${to}"/>
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#g)" opacity="0.9"/>
  <text x="40" y="560" fill="#f6f5ef" fill-opacity="0.75" font-family="sans-serif" font-size="30" letter-spacing="6">${safeLabel}${tag}</text>
</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

/** Tres tomas del mismo producto para galería y lightbox. */
export function productImages(categorySlug, label, count = 3) {
  return Array.from({ length: count }, (_, variant) =>
    placeholderImage(categorySlug, label, variant),
  )
}
