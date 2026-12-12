import { useEffect } from "react"

/**
 * Título y meta description por página. El resto de metadata (charset,
 * viewport, fuentes) vive en index.html.
 */
export function useDocumentTitle(title, description) {
  useEffect(() => {
    document.title = title
    if (description) {
      let meta = document.querySelector('meta[name="description"]')
      if (!meta) {
        meta = document.createElement("meta")
        meta.setAttribute("name", "description")
        document.head.appendChild(meta)
      }
      meta.setAttribute("content", description)
    }
  }, [title, description])
}
