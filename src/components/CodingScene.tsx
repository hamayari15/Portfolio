import { useCallback, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { profile } from '../content'
import { COS, SIN, TOP_FACE, points } from '../lib/iso'
import { PROGRAMS } from '../lib/programs'
import { DevDesk } from './DevDesk'
import { Icon } from './Icon'

// The floor he works on: width, depth, thickness.
const W = 380
const D = 184
const T = 18
/** Room above the floor for the monitor. */
const ABOVE = 116

/**
 * The hero animation: a developer at his desk, coding in one language after
 * another. It stops when paused, when it is out of view, and for visitors who
 * asked for reduced motion.
 */
export function CodingScene() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const still = Boolean(useReducedMotion())
  const [paused, setPaused] = useState(false)
  const [program, setProgram] = useState(0)
  const next = useCallback(() => setProgram((p) => (p + 1) % PROGRAMS.length), [])

  return (
    <motion.div
      ref={ref}
      className="mx-auto w-full max-w-[640px]"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      <svg
        viewBox={`${-D * COS - 4} ${-ABOVE} ${(W + D) * COS + 8} ${(W + D) * SIN + T + ABOVE + 4}`}
        className="block h-auto max-h-[70svh] w-full"
        role="img"
        aria-label={`A developer seen from behind, coding at his desk in ${PROGRAMS.map((p) => p.language).join(', ')}`}
      >
        <polygon points={points([0, D, 0], [W, D, 0], [W, D, -T], [0, D, -T])} fill="var(--floor-left)" />
        <polygon points={points([W, 0, 0], [W, D, 0], [W, D, -T], [W, 0, -T])} fill="var(--floor-right)" />
        <g transform={TOP_FACE}>
          <rect width={W} height={D} fill="var(--floor)" />
          <rect x={110} y={46} width={160} height={118} rx={10} fill="var(--accent-soft)" />
        </g>
        <DevDesk
          program={program}
          typing={inView && !paused && !still}
          full={still}
          onTyped={next}
        />
      </svg>

      <div className="mt-4 flex min-h-11 items-center justify-center gap-2">
        {!still && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play the animation' : 'Pause the animation'}
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-muted transition-colors hover:text-accent"
          >
            <Icon size={17} width={2.4}>
              <path d={paused ? 'M8 5v14l11-7z' : 'M9 5v14M15 5v14'} />
            </Icon>
          </button>
        )}
        <p className="w-[15rem] text-ink">
          {profile.name.split(' ')[0]} is coding in {PROGRAMS[program].language}
        </p>
      </div>
    </motion.div>
  )
}
