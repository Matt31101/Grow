import { useEffect, useState } from "react"
import MenuOverlay from "./MenuOverlay"
import { siteConfig } from "../lib/siteConfig"
import "./Header.css"

const links = [
  { label: "Catálogo", href: "#catalogo" },
  { label: "Guía", href: "#guia" },
  { label: "Contacto", href: "#contacto" },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
      <div className="header__inner">
        <button
          type="button"
          className="header__menu-btn"
          aria-expanded={menuOpen}
          aria-controls="menu-overlay"
          onClick={() => setMenuOpen(true)}
        >
          <span className="header__burger" aria-hidden="true">
            <span />
            <span />
          </span>
          Menú
        </button>

        <a className="header__brand" href="/">
          {siteConfig.brand}
        </a>

        <a className="header__cta" href="#contacto">
          Consultar stock
        </a>
      </div>

      <MenuOverlay
        id="menu-overlay"
        open={menuOpen}
        links={links}
        onClose={() => setMenuOpen(false)}
      />
    </header>
  )
}
