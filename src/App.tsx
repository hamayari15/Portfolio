import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { applyTheme, getInitialTheme } from './lib/theme'
import type { Theme } from './lib/theme'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { ScrollToTop } from './components/ScrollToTop'
import { Home } from './pages/Home'
import { ProjectDetail } from './pages/ProjectDetail'
import { NotFound } from './pages/NotFound'

/**
 * New pages open at the top; going *back* (browser back / the in-page Back
 * links) restores where the visitor was — so returning from a project lands
 * on the project grid again instead of the top of the homepage. Links with a
 * section hash (`/#contact`) scroll to
 * that section, from any page, every time they're clicked.
 */
function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const navType = useNavigationType()
  const positions = useRef(new Map<string, number>())
  const current = useRef(pathname)

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => positions.current.set(current.current, window.scrollY))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const shown = useRef(pathname)
  useLayoutEffect(() => {
    current.current = pathname
    const samePage = shown.current === pathname
    shown.current = pathname
    const id = decodeURIComponent(hash.slice(1))
    if (id && navType !== 'POP') {
      if (!samePage) window.scrollTo(0, 0)
      // Let the new page lay out first, then glide to the section (honors scroll-margin-top).
      const raf = requestAnimationFrame(() =>
        id === 'home'
          ? window.scrollTo({ top: 0, behavior: 'smooth' })
          : document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }),
      )
      return () => cancelAnimationFrame(raf)
    }
    if (samePage && navType !== 'POP') return // e.g. a link to the page you're on: stay put
    const saved = positions.current.get(pathname)
    window.scrollTo(0, navType === 'POP' && saved !== undefined ? saved : 0)
  }, [pathname, hash, key, navType])

  return null
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    setTheme(next)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-svh flex-col">
        <a
          className="btn btn-primary fixed top-3 left-3 z-[100] -translate-y-24 focus:translate-y-0"
          href="#about"
        >
          Skip to content
        </a>
        <ScrollManager />
        <Header theme={theme} onToggleTheme={toggleTheme} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/project/:id" element={<ProjectDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </MotionConfig>
  )
}
