import { useEffect, useState } from "react"
import { listInquiriesAdmin, setInquiryStatus } from "../../lib/adminApi"
import "./AdminInquiriesPage.css"

const statusLabels = {
  nueva: "Nueva",
  contactada: "Contactada",
  cerrada: "Cerrada",
}

const nextStatus = {
  nueva: "contactada",
  contactada: "cerrada",
}

function formatDate(iso) {
  return new Intl.DateTimeFormat("es-UY", { dateStyle: "medium", timeStyle: "short" }).format(
    new Date(iso),
  )
}

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState([])
  const [status, setStatus] = useState("loading")
  const [notice, setNotice] = useState(null)

  useEffect(() => {
    let active = true
    listInquiriesAdmin()
      .then((rows) => {
        if (!active) return
        setInquiries(rows)
        setStatus("ready")
      })
      .catch((e) => {
        if (!active) return
        setNotice(`Error al cargar: ${String(e.message || e)}`)
        setStatus("error")
      })
    return () => {
      active = false
    }
  }, [])

  async function advance(row, next) {
    try {
      await setInquiryStatus(row.id, next)
      setInquiries((prev) => prev.map((i) => (i.id === row.id ? { ...i, status: next } : i)))
      setNotice("Estado actualizado.")
    } catch (e) {
      setNotice(`Error al cambiar estado: ${String(e.message || e)}`)
    }
  }

  return (
    <section className="admin-inquiries">
      <header className="admin-inquiries__head">
        <h1 className="admin-inquiries__title">Consultas</h1>
        {notice ? (
          <p className="admin-inquiries__notice" aria-live="polite">
            {notice}
          </p>
        ) : null}
      </header>

      {status !== "ready" ? (
        <p className="admin-inquiries__status" aria-live="polite">
          Cargando consultas…
        </p>
      ) : inquiries.length === 0 ? (
        <p className="admin-inquiries__status">Todavía no hay consultas.</p>
      ) : (
        <ul className="admin-inquiries__list">
          {inquiries.map((row) => (
            <li key={row.id} className={`admin-inquiries__card admin-inquiries__card--${row.status}`}>
              <div className="admin-inquiries__card-main">
                <p className="admin-inquiries__name">
                  {row.name} · <span className="admin-inquiries__phone">{row.phone}</span>
                </p>
                {row.products?.name ? (
                  <p className="admin-inquiries__product">
                    Consulta por: <strong>{row.products.name}</strong> ×{row.quantity}
                  </p>
                ) : (
                  <p className="admin-inquiries__product">Consulta general</p>
                )}
                {row.message ? <p className="admin-inquiries__message">{row.message}</p> : null}
                <p className="admin-inquiries__date">{formatDate(row.created_at)}</p>
              </div>
              <div className="admin-inquiries__card-actions">
                <span className={`admin-inquiries__status admin-inquiries__status--${row.status}`}>
                  {statusLabels[row.status]}
                </span>
                {nextStatus[row.status] ? (
                  <button
                    type="button"
                    className="admin-cta admin-cta--ghost"
                    onClick={() => advance(row, nextStatus[row.status])}
                  >
                    Marcar {statusLabels[nextStatus[row.status]].toLowerCase()}
                  </button>
                ) : (
                  <span className="admin-inquiries__done">✓ Terminada</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
