import { useEffect, useRef, useState } from "react"
import "./StatementReveal.css"

/**
 * Separa el statement en palabras. Los segmentos entre *asteriscos* van en
 * acento itálico (Fraunces). El texto completo queda en el DOM para lectores.
 */
function tokenize(statement) {
  const tokens = []
  statement.split(" ").forEach((word) => {
    if (word.includes("*")) {
      word
        .split("*")
        .filter(Boolean)
        .forEach((part) => tokens.push({ text: part, accent: true }))
    } else if (word) {
      tokens.push({ text: word, accent: false })
    }
  })
  return tokens
}

/** Entrada del statement por palabras al entrar en viewport (stagger 40–70ms). */
export default function StatementReveal({ as: Tag = "h2", children, className = "" }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={`statement ${inView ? "statement--in" : ""} ${className}`.trim()}>
      <span className="statement__words" aria-hidden="true">
        {tokenize(children).map((token, index) => (
          <span
            key={`${token.text}-${index}`}
            className={`statement__word${token.accent ? " statement__accent" : ""}`}
          >
            {token.text}&nbsp;
          </span>
        ))}
      </span>
      <span className="sr-only">{children}</span>
    </Tag>
  )
}
