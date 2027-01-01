import { Fragment } from 'react'
import { motion } from 'motion/react'

/**
 * The path one request takes through a system, as a chain of boxes with a
 * pulse travelling along each link (left to right on wide screens, top to
 * bottom on a phone). Boxes rise in one after another as the diagram scrolls
 * into view. Content: `flow` in projects.ts.
 */
export function FlowDiagram({
  steps,
  label,
}: {
  steps: { label: string; detail: string }[]
  label: string
}) {
  return (
    <figure className="surface mt-5 p-5" role="img" aria-label={label}>
      <div
        aria-hidden="true"
        className="flex items-stretch max-md:flex-col"
      >
        {steps.map((s, i) => (
          <Fragment key={s.label}>
            {i > 0 && <Link index={i} />}
            <motion.div
              className="flex min-w-0 flex-1 flex-col gap-1 rounded-xl border border-line bg-inset px-3 py-3"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-sm leading-snug font-semibold text-ink">{s.label}</span>
              <span className="text-[0.82rem] leading-snug text-muted">{s.detail}</span>
            </motion.div>
          </Fragment>
        ))}
      </div>
    </figure>
  )
}

/** A connector with a dot running along it, staggered so the pulse travels down the chain. */
function Link({ index }: { index: number }) {
  const delay = { animationDelay: `${(index - 1) * 0.3}s` }
  return (
    <span className="relative shrink-0 max-md:mx-auto max-md:h-6 max-md:w-0.5 md:my-auto md:h-0.5 md:w-6">
      <span className="absolute inset-0 rounded-full bg-line" />
      <span
        className="absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent max-md:hidden motion-safe:animate-flow-x"
        style={delay}
      />
      <span
        className="absolute left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent md:hidden motion-safe:animate-flow-y"
        style={delay}
      />
    </span>
  )
}
