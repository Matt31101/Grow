import { useEffect, useRef } from "react"
import "./Lightbox.css"

/** Overlay con la grilla de fotos. Escape y click fuera cierran. */
export default function Lightbox({ images, alt, onClose }) {
  const panelRef = useRef(null)

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose()
    }
    document.addEventListener("keydown", onKey)
    const previouslyFocused = document.activeElement
    panelRef.current?.querySelector("button")?.focus()
    document.body.style.overflow = "hidden"

    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [onClose])

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Galería de fotos">
      <button type="button" className="lightbox__backdrop" aria-label="Cerrar galería" onClick={onClose} />

      <div className="lightbox__panel" ref={panelRef}>
        <button type="button" className="lightbox__close" onClick={onClose}>
          Cerrar
        </button>
        <ul className="lightbox__grid">
          {images.map((src, i) => (
            <li key={src}>
              <img src={src} alt={`${alt} — foto ${i + 1}`} loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
