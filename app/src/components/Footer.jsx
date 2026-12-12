import { siteConfig, whatsappUrl } from "../lib/siteConfig"
import "./Footer.css"

/** Footer mínimo tipo menú editorial (estructura del reel de referencia). */
export default function Footer() {
  const year = new Date().getFullYear()
  const links = [
    { label: "Catálogo", href: "#catalogo" },
    { label: "Guía de cultivo", href: "#guia" },
    { label: "Contacto", href: "#contacto" },
    { label: "WhatsApp", href: whatsappUrl() },
  ]

  return (
    <footer className="footer">
      <div className="container">
        <nav aria-label="Footer">
          <ul className="footer__links">
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="footer__brand">{siteConfig.brand}</p>
        <p className="footer__legal">{siteConfig.legalNote}</p>
        <p className="footer__meta">
          © {year} {siteConfig.brand} · {siteConfig.city} · Diseñado en {siteConfig.country}
        </p>
      </div>
    </footer>
  )
}
