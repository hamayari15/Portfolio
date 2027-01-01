import type { ReactNode } from 'react'
import { profile, stats } from '../content'
import { scrollToSection } from '../lib/sections'
import { CountUp } from './CountUp'
import { Icon } from './Icon'
import { Reveal } from './Reveal'
import { SectionHeader } from './SectionHeader'

const STAT_ICON: Record<string, ReactNode> = {
  Projects: <path d="M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8" />,
  'Full-stack apps': <path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5" />,
  Technologies: <path d="M8 6L3 12l5 6M16 6l5 6-5 6" />,
}

export function About() {
  return (
    <section id="about" className="scroll-mt-24 px-6 py-24 max-sm:px-4 max-sm:py-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeader title="About" />
        </Reveal>

        <div className="mt-10 grid grid-cols-[1.1fr_1fr] gap-12 max-lg:grid-cols-1 max-lg:gap-8">
          <Reveal className="flex flex-col gap-4">
            {profile.about.map((text) => (
              <p
                key={text}
                className="text-lg leading-relaxed text-muted max-sm:text-base"
              >
                {text}
              </p>
            ))}
            <p className="text-lg leading-relaxed text-muted max-sm:text-base">
              I speak{' '}
              {profile.languages.map((l, i) => (
                <span key={l.name}>
                  {i > 0 && (i === profile.languages.length - 1 ? ' and ' : ', ')}
                  <strong className="font-semibold text-ink">{l.name}</strong> ({l.level})
                </span>
              ))}
              .
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid grid-cols-3 gap-4 max-sm:gap-2.5">
              {stats.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => scrollToSection(s.target)}
                  aria-label={`${s.value} ${s.label}, go to ${s.target}`}
                  className="surface flex cursor-pointer flex-col items-center gap-1 px-3 py-6 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-accent"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-inset text-accent">
                    <Icon size={19} width={1.8}>
                      {STAT_ICON[s.label]}
                    </Icon>
                  </span>
                  <span className="mt-2 font-display text-3xl font-semibold text-ink">
                    <CountUp value={s.value} />
                  </span>
                  <span className="text-sm text-muted">{s.label}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
