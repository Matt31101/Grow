import {
  roots,
  stem,
  branches,
  leaves,
  calyxes,
  pistils,
  sugarLeaves,
  trichomes,
} from "./plantGeometry"
import "./PlantScene.css"

const stages = [
  {
    key: "raices",
    index: "01",
    label: "Raíces",
    statement: ["Todo empieza", "abajo, donde", ["no se ve", "em"]],
    text: "Sustrato vivo, riego justo y paciencia: lo que pasa bajo tierra decide todo lo demás.",
  },
  {
    key: "tallo",
    index: "02",
    label: "Tallo y hojas",
    statement: ["El tallo sostiene", "la promesa."],
    text: "Luz 18/6 y un poco de aire: la estructura del vegetativo define lo que cosechás arriba.",
  },
  {
    key: "hojas",
    index: "03",
    label: "Hojas",
    statement: ["Las hojas", "son el motor."],
    text: "Cada abanico convierte luz en energía. Hojas limpias y verdes: la planta avanza sola.",
  },
  {
    key: "cogollo",
    index: "04",
    label: "Cogollo",
    statement: ["Y acá,", "el cogollo."],
    text: "Tricomas como escarcha y pistils naranjas: la recompensa de cien días de oficio.",
  },
]

function StatementText({ parts }) {
  return parts.map((part, i) => {
    if (Array.isArray(part)) {
      return (
        <em key={i} className="plant-text__accent">
          {part[0]}{" "}
        </em>
      )
    }
    return (
      <span key={i} className="plant-text__line">
        {part}{" "}
      </span>
    )
  })
}

/**
 * Escena cinematográfica con scroll: la planta se construye por etapas
 * (raíces → tallo → hojas → cogollo) usando scroll-driven animations
 * de CSS (animation-timeline), sin JS de scroll. Con reduced-motion o
 * sin soporte, todo se ve estático y completo.
 */
export default function PlantScene() {
  return (
    <section className="plant-scene" aria-label="Las etapas del cultivo">
      <div className="plant-scene__stage">
        <div className="plant-scene__visual" aria-hidden="true">
          <svg className="plant-svg" viewBox="0 0 400 560" role="img">
            {/* línea de suelo */}
            <path className="plant-ground" d="M 120 470 H 280" />

            {/* 01 — raíces */}
            <g className="plant-part plant-part--roots">
              {roots.map((d, i) => (
                <path key={i} className="plant-root" d={d} style={{ "--part-i": i }} />
              ))}
            </g>

            {/* 02 — tallo y ramas */}
            <g className="plant-part plant-part--stem">
              <path className="plant-stem" d={stem} />
              {branches.map((d, i) => (
                <path key={i} className="plant-branch" d={d} style={{ "--part-i": i }} />
              ))}
            </g>

            {/* 03 — hojas abanico (el g externo posiciona, el interno se anima) */}
            <g className="plant-part plant-part--leaves">
              {leaves.map((leaf, i) => (
                <g key={i} transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.rotDeg}) scale(${leaf.scale})`}>
                  <g className="plant-leaf" style={{ "--part-i": i }}>
                    {leaf.fingers.map((d, j) => (
                      <path key={j} className="plant-leaf-finger" d={d} />
                    ))}
                    <line className="plant-leaf-rib" x1="0" y1="0" x2="0" y2="-116" />
                  </g>
                </g>
              ))}
            </g>

            {/* 04 — cogollo */}
            <g className="plant-part plant-part--bud">
              {sugarLeaves.map((leaf, i) => (
                <path key={`sl-${i}`} className="plant-sugar-leaf" d={leaf.d} />
              ))}
              {calyxes.map((c, i) => (
                <ellipse
                  key={`c-${i}`}
                  className="plant-calyx"
                  cx={c.cx}
                  cy={c.cy}
                  rx={c.rx}
                  ry={c.ry}
                  style={{ "--part-i": i }}
                />
              ))}
              {pistils.map((d, i) => (
                <path key={`p-${i}`} className="plant-pistil" d={d} style={{ "--part-i": i }} />
              ))}
              {trichomes.map((t, i) => (
                <circle
                  key={`t-${i}`}
                  className={`plant-trichome ${t.amber ? "plant-trichome--amber" : ""}`}
                  cx={t.cx}
                  cy={t.cy}
                  r={t.r}
                  style={{ "--part-i": i }}
                />
              ))}
            </g>
          </svg>
        </div>

        <div className="plant-scene__texts">
          {stages.map((stage, i) => (
            <div key={stage.key} className={`plant-text plant-text--${i + 1}`}>
              <p className="eyebrow eyebrow--dark plant-text__eyebrow">
                {stage.index} — {stage.label}
              </p>
              <h2 className="plant-text__statement">
                <StatementText parts={stage.statement} />
              </h2>
              <p className="plant-text__body">{stage.text}</p>
            </div>
          ))}
        </div>

        <span className="plant-scene__spine" aria-hidden="true" />
      </div>
    </section>
  )
}
