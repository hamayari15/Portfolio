import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { profile } from '../content'
import { NAV, scrollToSection } from '../lib/sections'
import type { SectionId } from '../lib/sections'
import { isExternal, socials } from '../lib/socials'
import type { Theme } from '../lib/theme'
import { useScrollSpy } from '../lib/useScrollSpy'
import { Icon } from './Icon'

const IDS = NAV.map((n) => n.id)
/** The bar has room for the main ones only; Contact and the footer list them all. */
const BAR_SOCIALS = socials.filter((s) =>
  ['GitHub', 'LinkedIn', 'Email'].includes(s.label),
)

function SocialLinks({ className }: { className: string }) {
  return BAR_SOCIALS.map((s) => (
    <a
      key={s.label}
      href={s.href}
      target={isExternal(s.href) ? '_blank' : undefined}
      rel={isExternal(s.href) ? 'noreferrer' : undefined}
      aria-label={s.label}
      title={s.label}
      className={`grid size-9 place-items-center text-muted transition-colors duration-300 hover:text-accent ${className}`}
    >
      <Icon size={17} width={1.9}>
        {s.icon}
      </Icon>
    </a>
  ))
}

/**
 * Fixed nav: a full-width transparent bar at the top of the page that becomes
 * a narrower floating bar once the page is scrolled.
 */
export function Header({
  theme,
  onToggleTheme,
}: {
  theme: Theme
  onToggleTheme: () => void
}) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const isHome = pathname === '/'
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useScrollSpy(IDS, isHome)
  const shape = scrolled ? 'rounded-full' : 'rounded-lg'
  const themeLabel = `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id: SectionId) => {
    setMenuOpen(false)
    if (isHome) {
      scrollToSection(id)
    } else {
      navigate('/')
      window.setTimeout(() => scrollToSection(id), 80)
    }
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center">
      <div
        className={`pointer-events-auto flex items-center justify-between gap-4 border transition-[width,padding,margin,border-radius,border-color,background-color,box-shadow] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? 'mt-3 w-[min(94vw,960px)] rounded-full border-line bg-glass py-2 pr-2.5 pl-5 shadow-[0_14px_40px_-18px_rgba(0,0,0,0.55)] backdrop-blur-md'
            : 'mt-0 w-[min(100%,75rem)] rounded-2xl border-transparent bg-transparent px-6 py-4 shadow-none max-sm:px-4'
        }`}
      >
        <button
          type="button"
          onClick={() => go('home')}
          aria-label={`${profile.name}, home`}
          className="cursor-pointer font-display text-xl font-bold tracking-tight text-accent"
        >
          {profile.initials}
        </button>

        <nav
          className={`flex items-center transition-all duration-500 max-lg:hidden ${scrolled ? 'gap-5' : 'gap-6'}`}
          aria-label="Sections"
        >
          {NAV.map((n) => (
            <button
              key={n.id}
              type="button"
              className="navlink cursor-pointer"
              data-active={isHome && active === n.id}
              onClick={() => go(n.id)}
            >
              {n.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 max-lg:hidden">
            <SocialLinks className={shape} />
          </div>
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              download
              className={`btn max-lg:hidden ${scrolled ? '!rounded-full !py-2' : ''}`}
            >
              Resume
            </a>
          )}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className={`grid size-9 cursor-pointer place-items-center border border-line bg-raised text-ink transition-all duration-300 hover:border-accent hover:text-accent ${shape}`}
          >
            <Icon size={17}>
              {theme === 'dark' ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </>
              ) : (
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              )}
            </Icon>
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className={`hidden size-9 cursor-pointer place-items-center border border-line bg-raised text-ink max-lg:grid ${shape}`}
          >
            <Icon>
              <path d={menuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
            </Icon>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="pointer-events-auto mt-2 flex w-[min(94vw,880px)] flex-col gap-1 rounded-2xl border border-line bg-raised p-2 shadow-[var(--shadow-card)] lg:hidden"
          aria-label="Sections"
        >
          {NAV.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => go(n.id)}
              className="cursor-pointer rounded-xl px-4 py-2.5 text-left text-ink transition-colors hover:bg-inset hover:text-accent"
            >
              {n.label}
            </button>
          ))}
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              download
              className="rounded-xl px-4 py-2.5 text-accent"
            >
              Resume
            </a>
          )}
          <div className="mt-1 flex items-center gap-1 border-t border-line-soft px-2 pt-2">
            <SocialLinks className="rounded-lg" />
          </div>
        </nav>
      )}
    </header>
  )
}
