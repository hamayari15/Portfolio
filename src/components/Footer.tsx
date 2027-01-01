import { profile } from '../content'
import { isExternal, socials } from '../lib/socials'

export function Footer() {
  return (
    <footer className="border-t border-line-soft px-6 py-8 max-sm:px-4">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <nav
          className="flex flex-wrap items-center gap-5 text-sm text-muted"
          aria-label="Social links"
        >
          {socials.map((s) => (
            <a
              key={s.label}
              className="transition-colors hover:text-accent"
              href={s.href}
              target={isExternal(s.href) ? '_blank' : undefined}
              rel={isExternal(s.href) ? 'noreferrer' : undefined}
            >
              {s.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
