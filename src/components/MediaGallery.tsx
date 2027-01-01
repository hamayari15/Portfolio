import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { Media } from '../content'
import { thumbnailSrc } from '../lib/media'

/** The first picture or video of a project, large, under its title. */
export function HeroMedia({ item }: { item?: Media }) {
  const [open, setOpen] = useState(false)
  if (!item) return null
  return (
    <figure className="mt-8">
      <div className="overflow-hidden rounded-2xl border border-line">
        {item.type === 'youtube' ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${item.src}`}
            title={item.alt}
            loading="lazy"
            allow="fullscreen; picture-in-picture"
            allowFullScreen
            className="block aspect-video w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`Enlarge: ${item.caption ?? item.alt}`}
            className="block w-full cursor-zoom-in"
          >
            <img src={item.src} alt={item.alt} className="block w-full" />
          </button>
        )}
      </div>
      {item.caption && (
        <figcaption className="mt-2.5 text-sm text-faint">{item.caption}</figcaption>
      )}
      <AnimatePresence>
        {open && (
          <Lightbox items={[item]} index={0} onClose={() => setOpen(false)} onIndex={() => {}} />
        )}
      </AnimatePresence>
    </figure>
  )
}

/**
 * Thumbnails that open full size, with arrow keys to move between them.
 * `phone` is for tall phone screenshots: smaller, more of them in a row.
 */
export function MediaGallery({ media, phone }: { media: Media[]; phone?: boolean }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <>
      <div
        className={`mt-5 grid ${
          phone
            ? 'grid-cols-4 gap-6 max-sm:grid-cols-2 max-sm:gap-4'
            : 'grid-cols-2 gap-5 max-sm:grid-cols-1'
        }`}
      >
        {media.map((m, i) => (
          <figure key={m.src}>
            <button
              type="button"
              onClick={() => setOpenIndex(i)}
              aria-label={`Enlarge: ${m.caption ?? m.alt}`}
              className={`block w-full cursor-zoom-in overflow-hidden border border-line transition-colors hover:border-accent ${
                phone ? 'rounded-[14%/7%]' : 'rounded-xl'
              }`}
            >
              <img
                src={thumbnailSrc(m)}
                alt={m.alt}
                loading="lazy"
                className="block w-full"
              />
            </button>
            {m.caption && (
              <figcaption className="mt-2 text-sm text-faint">{m.caption}</figcaption>
            )}
          </figure>
        ))}
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <Lightbox
            items={media}
            index={openIndex}
            onClose={() => setOpenIndex(null)}
            onIndex={setOpenIndex}
          />
        )}
      </AnimatePresence>
    </>
  )
}

function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: Media[]
  index: number
  onClose: () => void
  onIndex: (i: number) => void
}) {
  const item = items[index]

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') onIndex((index + 1) % items.length)
      else if (e.key === 'ArrowLeft')
        onIndex((index - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [index, items.length, onClose, onIndex])

  if (!item) return null

  return (
    <motion.div
      className="fixed inset-0 z-[200] grid place-items-center bg-black/85 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
    >
      <motion.figure
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex max-h-[86vh] max-w-[92vw] flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={thumbnailSrc(item)}
          alt={item.alt}
          className="max-h-[80vh] max-w-[92vw] rounded-lg object-contain shadow-[var(--shadow-card)]"
        />
        {item.caption && (
          <figcaption className="mt-3 text-center text-sm text-white/80">
            {item.caption}
          </figcaption>
        )}
      </motion.figure>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-4 right-4 grid size-10 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onIndex((index - 1 + items.length) % items.length)
            }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20 max-sm:left-1"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onIndex((index + 1) % items.length)
            }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20 max-sm:right-1"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white/80">
            {index + 1} / {items.length}
          </p>
        </>
      )}
    </motion.div>
  )
}
