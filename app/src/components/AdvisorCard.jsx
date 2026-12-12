import "./AdvisorCard.css"

/** Tarjeta simple del asesor asignado (reemplazo propio de ProfileCard, D-17). */
export default function AdvisorCard({ name = "Nico", role = "Asesor de cultivo" }) {
  return (
    <aside className="advisor" aria-label="Asesor asignado">
      <span className="advisor__avatar" aria-hidden="true">
        {name.charAt(0)}
      </span>
      <div>
        <p className="advisor__name">{name}</p>
        <p className="advisor__role">{role}</p>
        <p className="advisor__note">Te responde él mismo, no un bot.</p>
      </div>
    </aside>
  )
}
