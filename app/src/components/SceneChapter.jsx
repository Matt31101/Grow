import StatementReveal from "./StatementReveal"
import "./SceneChapter.css"

/**
 * Capítulo cinematográfico a pantalla completa: número, statement, párrafo
 * corto y UNA acción. El fondo (partículas o gradiente) va detrás del contenido.
 */
export default function SceneChapter({ id, index, label, statement, text, action, background }) {
  return (
    <section className="chapter" id={id} aria-label={`Capítulo ${index} — ${label}`}>
      {background ? (
        <div className="chapter__bg" aria-hidden="true">
          {background}
        </div>
      ) : null}
      <div className="chapter__scrim" aria-hidden="true" />

      <div className="chapter__inner">
        <p className="eyebrow eyebrow--dark chapter__label">
          {index} — {label}
        </p>

        <StatementReveal className="chapter__statement">{statement}</StatementReveal>

        {text ? <p className="chapter__text">{text}</p> : null}

        {action ? (
          <div className="chapter__action">{action}</div>
        ) : null}
      </div>
    </section>
  )
}
