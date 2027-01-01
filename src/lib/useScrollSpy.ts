import { useEffect, useState } from 'react'
import type { SectionId } from './sections'

/**
 * Tracks which section is currently in view for nav highlighting.
 * Uses IntersectionObserver against the given section ids; the entry whose
 * top is nearest the header wins. `enabled: false` (e.g. on detail pages)
 * turns it off.
 */
export function useScrollSpy(ids: SectionId[], enabled = true): SectionId {
  const [active, setActive] = useState<SectionId>(ids[0])

  useEffect(() => {
    if (!enabled) return

    const onScroll = () => {
      // 'home' when still near the top
      if (window.scrollY < window.innerHeight * 0.5) {
        setActive('home')
        return
      }
      let current: SectionId = 'home'
      const marker = window.innerHeight * 0.35
      for (const id of ids) {
        if (id === 'home') continue
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= marker) current = id
      }
      setActive(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids, enabled])

  return active
}
