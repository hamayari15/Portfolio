import type { ReactNode } from 'react'

/**
 * Shared section header: one styled title, a short accent underline, and one
 * quick sentence — used by every homepage section for a consistent look.
 * Wrap the caller's usage in <Reveal> for the scroll-in animation.
 */
export function SectionHeader({
  title,
  description,
}: {
  title: ReactNode
  description?: ReactNode
}) {
  return (
    <div>
      <h2 className="text-[clamp(1.9rem,4.2vw,2.8rem)] font-semibold text-ink">
        {title}
      </h2>
      <span
        aria-hidden="true"
        className="mt-3 block h-[3px] w-12 rounded-full bg-accent"
      />
      {description && (
        <p className="mt-4 max-w-[56ch] text-muted">{description}</p>
      )}
    </div>
  )
}
