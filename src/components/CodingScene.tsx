import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { profile, projects } from '../content'
import { COS, SIN, TOP_FACE, points } from '../lib/iso'
import { DevDesk } from './DevDesk'
import { Icon } from './Icon'

const APPS = projects.filter((p) => p.featured && p.media?.length)
const SHOW_MS = 3800

// The floor he works on: width, depth, thickness.
const W = 380
const D = 184
const T = 18
/** Room above the floor for the monitor. */
const ABOVE = 116

/**
 * The hero animation: a developer at his desk. He types some code, one of his
 * featured projects appears on the monitor, and he starts on the next one. It
 * stops when paused, when it is out of view, and for visitors who asked for
 * reduced motion.
 */
export function CodingScene() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const still = useReducedMotion()
  const [paused, setPaused] = useState(false)
  // Without motion the first project is simply on the monitor.
  const [{ app, done }, setState] = useState({ app: 0, done: Boolean(still) })
  const running = inView && !paused && !still

  useEffect(() => {
    if (!running || !done) return
    const timer = window.setTimeout(
      () => setState((s) => ({ app: (s.app + 1) % APPS.length, done: false })),
      SHOW_MS,
    )
    return () => window.clearTimeout(timer)
  }, [running, done])

  const project = APPS[app]
  const cover = project?.media?.[0]
  if (!cover) return null

  const desk = (
    <DevDesk
      key="desk"
      program={app}
      typing={running && !done}
      onTyped={() => setState((s) => ({ ...s, done: true }))}
      picture={done ? { id: project.id, src: cover.src } : undefined}
    />
  )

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
        role="group"
        aria-label="A developer seen from behind, coding at his desk"
      >
        <polygon points={points([0, D, 0], [W, D, 0], [W, D, -T], [0, D, -T])} fill="var(--floor-left)" />
        <polygon points={points([W, 0, 0], [W, D, 0], [W, D, -T], [W, 0, -T])} fill="var(--floor-right)" />
        <g transform={TOP_FACE}>
          <rect width={W} height={D} fill="var(--floor)" />
          <rect x={110} y={46} width={160} height={118} rx={10} fill="var(--accent-soft)" />
        </g>
        {done ? (
          <Link to={`/project/${project.id}`} aria-label={`Open the ${project.name} project page`}>
            {desk}
          </Link>
        ) : (
          desk
        )}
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
          {done ? (
            <Link
              to={`/project/${project.id}`}
              className="font-medium text-accent underline-offset-4 hover:underline"
            >
              See {project.name}
            </Link>
          ) : (
            `${profile.name.split(' ')[0]} is coding`
          )}
        </p>
      </div>
    </motion.div>
  )
}
