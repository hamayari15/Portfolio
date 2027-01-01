import { useEffect, useRef, useState } from 'react'
import { useInViewOnce } from '../lib/useInViewOnce'

/**
 * Counts up from 0 to the integer in `value` once it scrolls into view, then
 * re-appends whatever prefix/suffix surrounded it (e.g. "10+" → 0..10 → "10+").
 * Kept intentionally simple — only used for the small integer stats in
 * About.tsx, not retrofitted onto every metric on the site.
 */
export function CountUp({
  value,
  className,
}: {
  value: string
  className?: string
}) {
  const [ref, inView] = useInViewOnce<HTMLSpanElement>('-40px')
  const match = value.match(/\d+/)
  const target = match ? parseInt(match[0], 10) : 0
  const prefix = match ? value.slice(0, match.index) : ''
  const suffix = match ? value.slice((match.index ?? 0) + match[0].length) : value
  const [n, setN] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    if (!inView || started.current || !match) return
    started.current = true
    const duration = 900
    const start = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration)
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {match ? n : value}
      {suffix}
    </span>
  )
}
