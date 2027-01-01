import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { profile, stats } from '../content'
import { scrollToSection } from '../lib/sections'
import { AppShowcase } from './AppShowcase'
import { Icon } from './Icon'

const DESCRIPTORS = profile.descriptors

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
})

/** Typewriter that types, holds, deletes, and moves to the next phrase.
 *  Renders the first phrase statically under prefers-reduced-motion. */
function Typewriter() {
  const [text, setText] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? DESCRIPTORS[0]
      : '',
  )
  const state = useRef({ phrase: 0, char: 0, deleting: false })

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    let timer = 0
    const tick = () => {
      const s = state.current
      const full = DESCRIPTORS[s.phrase]
      let delay = 46
      if (!s.deleting) {
        s.char++
        if (s.char === full.length) {
          s.deleting = true
          delay = 2400 // hold the completed phrase
        }
      } else {
        s.char--
        delay = 24
        if (s.char === 0) {
          s.deleting = false
          s.phrase = (s.phrase + 1) % DESCRIPTORS.length
          delay = 500
        }
      }
      setText(full.slice(0, s.char))
      timer = window.setTimeout(tick, delay)
    }
    timer = window.setTimeout(tick, 600)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <span className="text-accent">
      {text}
      <span
        className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.18em] animate-caret bg-accent"
        aria-hidden="true"
      />
    </span>
  )
}

export function Hero() {
  const [first, ...rest] = profile.name.split(' ')
  return (
    <section
      id="home"
      className="mx-auto grid min-h-svh w-full max-w-[75rem] grid-cols-[1fr_1.08fr] items-center gap-14 px-6 pt-28 pb-16 max-lg:grid-cols-1 max-lg:gap-12 max-sm:px-4 max-sm:pt-24"
    >
      <div>
        <motion.h1
          className="text-[clamp(3rem,6.4vw,5.4rem)] font-bold text-ink"
          {...rise(0.05)}
        >
          {first} <span className="block text-accent">{rest.join(' ')}</span>
        </motion.h1>

        <motion.p
          className="mt-5 font-display text-[clamp(1.25rem,2.2vw,1.6rem)] font-medium text-ink"
          {...rise(0.12)}
        >
          {profile.role}
          <span className="block">
            <Typewriter />
          </span>
        </motion.p>

        <motion.p
          className="mt-4 max-w-[46ch] text-lg leading-relaxed text-muted max-sm:text-base"
          {...rise(0.18)}
        >
          {profile.tagline}
        </motion.p>

        <motion.div className="mt-7 flex flex-wrap gap-x-7 gap-y-3" {...rise(0.24)}>
          {stats.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => scrollToSection(s.target)}
              className="cursor-pointer border-b border-transparent pb-0.5 text-sm text-muted transition-colors hover:border-accent hover:text-ink"
            >
              <strong className="font-display text-lg font-semibold text-ink">
                {s.value}
              </strong>{' '}
              {s.label}
            </button>
          ))}
        </motion.div>

        <motion.div className="mt-8 flex flex-wrap gap-3" {...rise(0.3)}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => scrollToSection('projects')}
          >
            See my work
            <Icon size={15} width={2.2}>
              <path d="M12 5v14M6 13l6 6 6-6" />
            </Icon>
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => scrollToSection('contact')}
          >
            Contact me
          </button>
          {profile.resumeUrl && (
            <a className="btn" href={profile.resumeUrl} target="_blank" rel="noreferrer">
              Resume
            </a>
          )}
        </motion.div>

        {profile.availability && (
          <motion.p
            className="mt-6 flex items-center gap-2.5 text-sm text-muted"
            {...rise(0.36)}
          >
            <span className="size-2 shrink-0 rounded-full bg-ok" aria-hidden="true" />
            {profile.availability}
          </motion.p>
        )}
      </div>

      <motion.div {...rise(0.25)}>
        <AppShowcase />
      </motion.div>
    </section>
  )
}
