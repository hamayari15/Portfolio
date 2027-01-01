import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { projects } from '../content'

const APPS = projects.filter((p) => p.featured && p.media?.length)

/**
 * The hero picture: real screenshots of the featured projects, on desktop and
 * phone. The buttons switch project, the picture opens its page.
 */
export function AppShowcase() {
  const [index, setIndex] = useState(0)
  const app = APPS[index]
  if (!app?.media) return null
  const phone = app.phones?.[0]

  return (
    <div>
      <Link
        to={`/project/${app.id}`}
        aria-label={`Open the ${app.name} project page`}
        className="group relative block pr-[7%] pb-[9%]"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={app.id}
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={app.media[0].src}
              alt={app.media[0].alt}
              width={1600}
              height={745}
              className="block aspect-[4/3] w-full rounded-2xl border border-line object-cover object-left-top transition-colors duration-300 group-hover:border-accent"
            />
            {phone && (
              <img
                src={phone.src}
                alt={phone.alt}
                width={520}
                height={1060}
                className="absolute right-0 bottom-0 block aspect-[520/1060] w-[25%] rounded-[14%/7%] object-cover object-top shadow-[var(--shadow-card)] transition-transform duration-500 group-hover:-translate-y-2"
              />
            )}
          </motion.div>
        </AnimatePresence>
      </Link>

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Choose a project">
        {APPS.map((p, i) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={`min-h-10 cursor-pointer rounded-full border px-4 text-sm font-medium transition-colors ${
              i === index
                ? 'border-accent bg-accent text-accent-ink'
                : 'border-line text-muted hover:border-accent hover:text-accent'
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>
    </div>
  )
}
