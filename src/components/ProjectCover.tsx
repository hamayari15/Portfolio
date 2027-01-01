import type { ProjectEntry } from '../content'
import { thumbnailSrc } from '../lib/media'
import { TechIcon } from './TechChip'

/** A project's first picture, or its main technologies when it has none (an API has no screen). */
export function ProjectCover({
  project: p,
  className = '',
  iconSize = 44,
}: {
  project: ProjectEntry
  className?: string
  iconSize?: number
}) {
  const cover = p.media?.[0]
  return cover ? (
    <img
      src={thumbnailSrc(cover)}
      alt={cover.alt}
      loading="lazy"
      className={`object-cover object-left-top ${className}`}
    />
  ) : (
    <span
      className={`flex items-center justify-center bg-inset ${className}`}
      style={{ gap: iconSize * 0.6 }}
      aria-hidden="true"
    >
      {p.stack.slice(0, 3).map((s) => (
        <TechIcon key={s} name={s} size={iconSize} />
      ))}
    </span>
  )
}
