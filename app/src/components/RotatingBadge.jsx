import { Link } from "react-router-dom"
import { useId } from "react"
import "./RotatingBadge.css"

/**
 * Badge circular con texto rotante (estilo del reel de referencia): la única
 * acción por capítulo. El anillo SVG es decorativo; el enlace real es accesible.
 */
export default function RotatingBadge({ to = "/", label, children }) {
  const pathId = useId()
  const ringText = `${children} · ${children} · ${children} ·`

  return (
    <Link className="rotating-badge" to={to} aria-label={label}>
      <svg className="rotating-badge__ring" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <path
            id={pathId}
            d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
            fill="none"
          />
        </defs>
        <text className="rotating-badge__text">
          <textPath href={`#${pathId}`}>{ringText}</textPath>
        </text>
      </svg>
      <svg className="rotating-badge__arrow" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 4v14m0 0l-5-5m5 5l5-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  )
}
