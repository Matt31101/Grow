import { useState } from "react"
import { createInquiry } from "../lib/inquiriesApi"
import { whatsappUrl, siteConfig } from "../lib/siteConfig"
import { useDocumentTitle } from "../lib/useDocumentTitle"
import "./ContactoPage.css"

export default function ContactoPage() {
  useDocumentTitle(
    "GROW | Contacto y asesoramiento",
    "Contanos qué querés cultivar y te armamos el presupuesto: WhatsApp, correo o formulario. Respuesta en menos de 24 horas.",
  )

  const [form, setForm] = useState({ name: "", phone: "", message: "" })
  const [state, setState] = useState({ status: "idle", error: null }) // idle | sending | ok | error

  async function handleSubmit(event) {
    event.preventDefault()
    if (state.status === "sending") return
    setState({ status: "sending", error: null })
    try {
      await createInquiry({
        productId: null,
        name: form.name.trim(),
        phone: form.phone.trim(),
        message: form.message.trim(),
      })
      setState({ status: "ok", error: null })
      setForm({ name: "", phone: "", message: "" })
    } catch {
      setState({ status: "error", error: "No pudimos registrar la consulta. Escribinos por WhatsApp y te respondemos igual." })
    }
  }

  return (
    <div className="contacto">
      <div className="contacto__inner">
        <div className="contacto__info">
          <p className="eyebrow">Contacto</p>
          <h1 className="contacto__title">
            Encontrá el <em>kit</em> para tu próxima cosecha.
          </h1>
          <p className="contacto__note">
            Contanos qué querés cultivar y te respondemos con el presupuesto
            y el armado. Sin compromiso.
          </p>

          <div className="contacto__channels">
            <div className="contacto__channel">
              <p className="contacto__channel-label">WhatsApp</p>
              <a
                className="contacto__whatsapp"
                href={whatsappUrl()}
                target="_blank"
                rel="noreferrer"
              >
                Escribir por WhatsApp
              </a>
              <p className="contacto__channel-note">Respuesta rápida para consultas puntuales.</p>
            </div>

            <div className="contacto__channel">
              <p className="contacto__channel-label">Correo</p>
              <a className="contacto__link" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>
            </div>

            <div className="contacto__channel">
              <p className="contacto__channel-label">Zona</p>
              <p className="contacto__link">{siteConfig.city}, {siteConfig.country}</p>
            </div>
          </div>
        </div>

        <form className="contacto__form" onSubmit={handleSubmit}>
          <header className="contacto__form-head">
            <h2 className="contacto__form-title">Enviar una consulta</h2>
            <p className="contacto__form-required">Campos con * obligatorios.</p>
          </header>

          <label className="contacto__field">
            Nombre *
            <input
              type="text"
              required
              minLength={2}
              maxLength={60}
              autoComplete="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Tu nombre"
            />
          </label>

          <label className="contacto__field">
            Teléfono *
            <input
              type="tel"
              required
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="09X XXX XXX"
            />
          </label>

          <label className="contacto__field">
            Mensaje *
            <textarea
              rows="5"
              required
              minLength={10}
              maxLength={500}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Qué querés cultivar, tu espacio, presupuesto…"
            />
          </label>

          {state.status === "ok" ? (
            <p className="contacto__feedback contacto__feedback--ok" aria-live="polite">
              Consulta registrada. Te contactamos en menos de 24 horas.
            </p>
          ) : null}
          {state.error ? (
            <p className="contacto__feedback contacto__feedback--error" role="alert" aria-live="polite">
              {state.error}
            </p>
          ) : null}

          <button className="contacto__cta" type="submit" disabled={state.status === "sending"}>
            {state.status === "sending" ? "Enviando…" : "Enviar consulta"}
          </button>
        </form>
      </div>
    </div>
  )
}
