/**
 * Foto de cada producto del catálogo (stock de Pexels, licencia libre).
 * La fuente de verdad de imágenes sigue siendo `products.images` en la base;
 * este mapa se usa como respaldo cuando el producto no tiene imágenes.
 */
import carpa from "../assets/products/carpa-cultivo-120x120.jpg"
import kitLed from "../assets/products/kit-led-150w-espectro-completo.jpg"
import extractor from "../assets/products/extractor-4-filtro-carbon.jpg"
import tierra from "../assets/products/tierra-cultivo-50l.jpg"
import fertilizante from "../assets/products/fertilizante-floracion-1l.jpg"
import semillas from "../assets/products/pack-semillas-feminizadas-5.jpg"
import tanque from "../assets/products/tanque-riego-20l-bomba.jpg"
import higrometro from "../assets/products/higrometro-termometro-digital.jpg"
import ventilador from "../assets/products/ventilador-oscilacion-30cm.jpg"
import medidor from "../assets/products/medidor-ph-ec-2-en-1.jpg"

export const productArt = {
  "carpa-cultivo-120x120": carpa,
  "kit-led-150w-espectro-completo": kitLed,
  "extractor-4-filtro-carbon": extractor,
  "tierra-cultivo-50l": tierra,
  "fertilizante-floracion-1l": fertilizante,
  "pack-semillas-feminizadas-5": semillas,
  "tanque-riego-20l-bomba": tanque,
  "higrometro-termometro-digital": higrometro,
  "ventilador-oscilacion-30cm": ventilador,
  "medidor-ph-ec-2-en-1": medidor,
}

/** Foto principal de un producto: base → arte empaquetado → gradiente. */
export function mainImage(product, categorySlug, brand) {
  if (product.images && product.images[0]) return product.images[0]
  if (productArt[product.slug]) return productArt[product.slug]
  return null
}
