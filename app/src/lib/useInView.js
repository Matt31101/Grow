import { useEffect, useRef, useState } from "react"

/** true cuando el elemento entró al viewport (una vez). Para cargar piezas pesadas solo al verlas. */
export function useInView(ref) {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node || inView) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [ref, inView])

  return inView
}
