import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { projects } from '../content'
import { Icon } from './Icon'
import { TechIcon } from './TechChip'

const APPS = projects.filter((p) => p.featured && p.media?.length)

// Geometry. Every plate is a W x D x T box drawn in isometric projection.
const W = 380
const D = 198
const T = 16
const GAP = 86
const BAR = 20
const COS = 0.866
const SIN = 0.5
/** Maps flat drawing coordinates onto the top face of a plate. */
const TOP_FACE = `matrix(${COS} ${SIN} ${-COS} ${SIN} 0 0)`
const point = (x: number, y: number, down = 0) =>
  `${(x - y) * COS},${(x + y) * SIN + down}`

const SIDE_LEFT = [point(0, D), point(W, D), point(W, D, T), point(0, D, T)].join(' ')
const SIDE_RIGHT = [point(W, 0), point(W, D), point(W, D, T), point(W, 0, T)].join(' ')

/** Top to bottom. Plate 0 is the visitor's screen. */
const LAYERS = ['Browser', 'Angular', 'Express', 'Node.js', 'MongoDB']

/** One request, down to the database and back up. */
const STEPS: { layer: number; text: string; ms: number }[] = [
  { layer: 1, text: 'Angular asks for the next project', ms: 1000 },
  { layer: 2, text: 'Express receives the request', ms: 1000 },
  { layer: 3, text: 'Node.js runs the code', ms: 1000 },
  { layer: 4, text: 'MongoDB finds the data', ms: 1200 },
  { layer: 3, text: 'Node.js prepares the answer', ms: 700 },
  { layer: 2, text: 'Express sends it back as JSON', ms: 700 },
  { layer: 1, text: 'Angular draws the page', ms: 900 },
  { layer: 0, text: '', ms: 3600 },
]
const ON_SCREEN = STEPS.length - 1

const EASE = [0.22, 1, 0.36, 1] as const

function Plate({ index, active }: { index: number; active: boolean }) {
  const name = LAYERS[index]
  const fill = active ? 'var(--accent)' : 'var(--plate)'
  const face = { transition: 'fill 350ms' }
  return (
    <>
      <polygon points={SIDE_LEFT} style={{ ...face, fill: active ? 'var(--plate-on-left)' : 'var(--plate-left)' }} />
      <polygon points={SIDE_RIGHT} style={{ ...face, fill: active ? 'var(--plate-on-right)' : 'var(--plate-right)' }} />
      <g transform={TOP_FACE}>
        <rect width={W} height={D} style={{ ...face, fill }} />
        {index > 0 && (
          <>
            <g transform={`translate(22 ${D - 53})`}>
              <TechIcon name={name} size={40} color={active ? 'var(--accent-ink)' : undefined} />
            </g>
            <text
              x={78}
              y={D - 22}
              fontSize={33}
              fontWeight={600}
              fontFamily="var(--font-display)"
              style={{ ...face, fill: active ? 'var(--accent-ink)' : 'var(--ink)' }}
            >
              {name}
            </text>
          </>
        )}
      </g>
    </>
  )
}

/**
 * The hero animation: the MEAN stack, drawn as a real stack. A request goes
 * from the screen down to the database and back, then the next featured
 * project appears on the screen. It stops when paused, when it is out of
 * view, and for visitors who asked for reduced motion.
 */
export function StackScene() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const still = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const [{ step, app }, setState] = useState({ step: ON_SCREEN, app: 0 })
  const running = inView && !paused && !still

  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(
      () =>
        setState((s) => {
          const next = (s.step + 1) % STEPS.length
          // the new project appears when the answer reaches the screen
          return { step: next, app: next === ON_SCREEN ? (s.app + 1) % APPS.length : s.app }
        }),
      STEPS[step].ms,
    )
    return () => window.clearTimeout(timer)
  }, [running, step])

  const project = APPS[app]
  const cover = project?.media?.[0]
  if (!cover) return null
  const { layer } = STEPS[step]
  const bottom = LAYERS.length - 1
  const wireX = (W - D * 0.5) * COS
  const wireY = (W + D * 0.5) * SIN + T / 2

  return (
    <div ref={ref} className="mx-auto w-full max-w-[540px]">
      <svg
        viewBox={`${-D * COS - 6} -8 ${(W + D) * COS + 12} ${(W + D) * SIN + bottom * GAP + T + 16}`}
        className="block h-auto max-h-[66svh] w-full overflow-visible"
        role="group"
        aria-label="The MEAN stack as five layers: the browser, Angular, Express, Node.js and MongoDB"
      >
        {LAYERS.map((_, i) => bottom - i).map((i) => (
          <g key={i} transform={`translate(0 ${i * GAP})`}>
            <motion.g
              initial={still ? false : { opacity: 0, y: -90 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 + (bottom - i) * 0.13, ease: EASE }}
            >
              <motion.g
                animate={{ y: layer === i && !still ? -7 : 0 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <Plate index={i} active={layer === i && i > 0} />
                {i === 0 && (
                  <Link to={`/project/${project.id}`} aria-label={`Open the ${project.name} project page`}>
                    <g transform={TOP_FACE}>
                      {[14, 27, 40].map((x) => (
                        <circle key={x} cx={x} cy={BAR / 2} r={3.6} fill="var(--accent)" />
                      ))}
                      <rect y={BAR} width={W} height={D - BAR} fill="var(--bg-inset)" />
                      <AnimatePresence initial={false}>
                        <motion.image
                          key={project.id}
                          href={cover.src}
                          y={BAR}
                          width={W}
                          height={D - BAR}
                          preserveAspectRatio="none"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.5 }}
                        />
                      </AnimatePresence>
                    </g>
                  </Link>
                )}
              </motion.g>
            </motion.g>
          </g>
        ))}

        {!still && (
          <motion.g
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.3 }}
          >
            <line
              x1={wireX}
              x2={wireX}
              y1={wireY}
              y2={wireY + bottom * GAP}
              stroke="var(--accent)"
              strokeWidth={2}
              strokeDasharray="2 7"
              strokeLinecap="round"
            />
            <motion.circle
              cx={wireX}
              cy={wireY}
              r={9}
              fill="var(--accent)"
              stroke="var(--bg)"
              strokeWidth={4}
              initial={false}
              animate={{ y: layer * GAP }}
              transition={{ duration: 0.55, ease: 'easeInOut' }}
            />
          </motion.g>
        )}
      </svg>

      <div className="mt-5 flex min-h-11 items-center justify-center gap-3">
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
        <p className="w-[17.5rem] text-ink max-sm:w-[15.5rem]">
          {step === ON_SCREEN ? (
            <Link
              to={`/project/${project.id}`}
              className="font-medium text-accent underline-offset-4 hover:underline"
            >
              See {project.name}
            </Link>
          ) : (
            STEPS[step].text
          )}
        </p>
      </div>
    </div>
  )
}
