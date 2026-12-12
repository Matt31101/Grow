import { useEffect, useRef, useState } from "react"
import Lightbox from "./Lightbox"
import "./ProductGallery.css"

/**
 * Galería del detalle: imagen principal 4:3, miniaturas, contador y lightbox.
 * En productos agotados aplica un velo sobrio.
 */
export default function ProductGallery({ images, alt, isOut = false }) {
  const [index, setIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const mediaRef = useRef(null)

  useEffect(() => {
    setIndex(0)
  }, [images])

  const openLightbox = () => setLightboxOpen(true)
  const closeLightbox = () => {
    setLightboxOpen(false)
    mediaRef.current?.focus()
  }

  return (
    <div className="gallery">
      <div className="gallery__main">
        <img
          ref={mediaRef}
          tabIndex={-1}
          src={images[index]}
          alt={`${alt} — foto ${index + 1} de ${images.length}`}
          width="800"
          height="600"
        />
        {isOut ? <span className="gallery__veil" aria-hidden="true" /> : null}
        <span className="gallery__counter" aria-hidden="true">
          {index + 1} / {images.length}
        </span>
        <button type="button" className="gallery__expand" onClick={openLightbox}>
          Ver todas las fotos
        </button>
      </div>

      <ul className="gallery__thumbs">
        {images.map((src, i) => (
          <li key={src}>
            <button
              type="button"
              className={`gallery__thumb ${i === index ? "is-active" : ""}`}
              aria-label={`Foto ${i + 1} de ${images.length}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
            >
              <img src={src} alt="" width="240" height="180" loading="lazy" />
            </button>
          </li>
        ))}
      </ul>

      {lightboxOpen ? (
        <Lightbox images={images} alt={alt} onClose={closeLightbox} />
      ) : null}
    </div>
  )
}
