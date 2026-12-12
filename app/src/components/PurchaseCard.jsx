import { useState } from "react"
import { siteConfig } from "../lib/siteConfig"
import { formatPrice } from "../lib/format"
import { createInquiry } from "../lib/inquiriesApi"
import "./PurchaseCard.css"

const stockText = {
  disponible: "En stock",
  bajo_stock: "Bajo stock",
  agotado: "Agotado",
}

/**
 * Columna sticky de compra: precio, cantidad, formulario de 3 campos y
 * WhatsApp con mensaje prellenado. Sin consultas en base todavía (etapa-05):
 * el formulario arma el mensaje de WhatsApp.
 */
export default function PurchaseCard({ product }) {
  const [quantity, setQuantity] = useState(1)
  const [form, setForm] = useState({ name: "", phone: "", message: "" })
  const [saveState, setSaveState] = useState(null) // null | "ok" | "error"
  const [sending, setSending] = useState(false)

  const isOut = product.stockStatus === "agotado"
  const isLow = product.stockStatus === "bajo_stock"

  const buildMessage = () => {
    const parts = []
    if (form.name.trim()) parts.push(`Soy ${form.name.trim()}`)
    if (form.phone.trim()) parts.push(`tel ${form.phone.trim()}`)
    const intro = isOut
      ? `Hola, quiero consultar por la reposición de "${product.name}".`
      : `Hola, quiero consultar por el stock de "${product.name}".`
    const qty = quantity > 1 ? ` Cantidad: ${quantity}.` : ""
    const extra = form.message.trim() ? ` ${form.message.trim()}` : ""
    const who = parts.length > 0 ? ` (${parts.join(", ")})` : ""
    return `${intro}${qty}${extra}${who}`
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (sending) return
    setSending(true)
    try {
      await createInquiry({
        productId: product.id,
        name: form.name.trim() || "sin nombre",
        phone: form.phone.trim() || "sin teléfono",
        message: form.message.trim(),
        quantity,
      })
      setSaveState("ok")
    } catch {
      // Sin Supabase o con error, igual abre WhatsApp: la consulta no se pierde
      setSaveState("error")
    }
    window.open(waHref, "_blank", "noopener")
    setSending(false)
  }

  const waHref = `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(buildMessage())}`

  const clampQuantity = (value) => {
    const n = Number.parseInt(value, 10)
    if (Number.isNaN(n)) return 1
    return Math.min(10, Math.max(1, n))
  }

  return (
    <aside className="purchase" aria-label="Comprar y consultar">
      <div className="purchase__price-row">
        <p className="purchase__price">{formatPrice(product.price)}</p>
        <span className={`purchase__stock ${isOut ? "purchase__stock--out" : isLow ? "purchase__stock--low" : ""}`}>
          {stockText[product.stockStatus]}
        </span>
      </div>

      <div className="purchase__qty">
        <label htmlFor="qty">Cantidad</label>
        <div className="purchase__qty-controls">
          <button type="button" aria-label="Restar cantidad" onClick={() => setQuantity((q) => clampQuantity(q - 1))}>
            −
          </button>
          <input
            id="qty"
            type="number"
            min="1"
            max="10"
            inputMode="numeric"
            value={quantity}
            onChange={(event) => setQuantity(clampQuantity(event.target.value))}
          />
          <button type="button" aria-label="Sumar cantidad" onClick={() => setQuantity((q) => clampQuantity(q + 1))}>
            +
          </button>
        </div>
      </div>

      <form className="purchase__form" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="f-name">Nombre</label>
          <input
            id="f-name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            placeholder="Tu nombre"
          />
        </div>
        <div>
          <label htmlFor="f-phone">Teléfono</label>
          <input
            id="f-phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(event) => setForm({ ...form, phone: event.target.value })}
            placeholder="09X XXX XXX"
          />
        </div>
        <div>
          <label htmlFor="f-msg">Mensaje (opcional)</label>
          <textarea
            id="f-msg"
            rows="2"
            value={form.message}
            onChange={(event) => setForm({ ...form, message: event.target.value })}
            placeholder="Contanos tu espacio o tu consulta"
          />
        </div>
      </form>

      <button className="purchase__cta" type="submit" disabled={sending}>
        {sending
          ? "Enviando…"
          : isOut
            ? "Consultar por reposición"
            : "Consultar stock por WhatsApp"}
      </button>

      <p className="purchase__note" aria-live="polite">
        {saveState === "ok"
          ? "Consulta registrada y WhatsApp abierto."
          : saveState === "error"
            ? "No pudimos registrarla en el sistema, pero WhatsApp quedó abierto."
            : "Respuesta < 24 h"}
      </p>
      <p className="purchase__seal">✓ Stock verificado hoy</p>
    </aside>
  )
}
