import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

/** Vertical list with a dot per entry, used by Experience and Education. */
export function Timeline({
  items,
}: {
  items: { key: string; content: ReactNode }[]
}) {
  return (
    <ol className="relative mt-12 pl-8 max-sm:pl-6">
      {items.map((item, i) => (
        <li key={item.key} className="relative pb-8 last:pb-0">
          {i < items.length - 1 && (
            <span
              className="absolute top-4 -bottom-4 -left-[31px] w-px bg-line max-sm:-left-[23px]"
              aria-hidden="true"
            />
          )}
          <span
            className="absolute top-1.5 -left-[41px] grid size-5 place-items-center rounded-full border-2 border-accent bg-bg max-sm:-left-[33px]"
            aria-hidden="true"
          >
            <span className="size-2 rounded-full bg-accent" />
          </span>
          <Reveal delay={i * 0.05}>{item.content}</Reveal>
        </li>
      ))}
    </ol>
  )
}
