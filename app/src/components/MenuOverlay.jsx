import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import { siteConfig, whatsappUrl } from "../lib/siteConfig"
import "./MenuOverlay.css"

/** Panel full-screen con links grandes. Cierra con Escape, click en el fondo o en un link. */
export default function MenuOverlay({ id, open, links, onClose }) {
  const panelRef = useRef(null)

  useEffect(() => {
    if (!open) return

    const onKey = (event) => {
      if (event.key === "Escape") onClose()
    }
    document.addEventListener("keydown", onKey)

    const previouslyFocused = document.activeElement
    panelRef.current?.querySelector("a, button")?.focus()
    document.body.style.overflow = "hidden"

    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="menu-overlay" id={id} role="dialog" aria-modal="true" aria-label="Menú de navegación">
      <button type="button" className="menu-overlay__backdrop" aria-label="Cerrar menú" onClick={onClose} />

      <div className="menu-overlay__panel" ref={panelRef}>
        <button type="button" className="menu-overlay__close" onClick={onClose}>
          Cerrar
        </button>

        <nav aria-label="Navegación principal">
          <ul className="menu-overlay__links">
            {links.map((link, index) => (
              <li key={link.label}>
                <Link to={link.to} onClick={onClose}>
                  <span className="menu-overlay__index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="menu-overlay__foot">
          <p>{siteConfig.tagline}</p>
          <p>
            {siteConfig.city} · {siteConfig.instagram}
          </p>
        </div>
      </div>
    </div>
  )
}
