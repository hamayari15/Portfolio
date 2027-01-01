import { useEffect, useRef, useState } from 'react'

/**
 * Fires once when the returned ref scrolls into view, then disconnects.
 * Dependency-free (IntersectionObserver) — used to trigger one-shot
 * animations like CountUp without pulling in a viewport-tracking library.
 */
export function useInViewOnce<T extends Element>(
  rootMargin = '-60px',
): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || inView) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          obs.disconnect()
        }
      },
      { rootMargin },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [inView, rootMargin])

  return [ref, inView]
}
