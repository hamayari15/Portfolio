import { experience } from '../content'
import { formatRange } from '../lib/format'
import { Reveal } from './Reveal'
import { SectionHeader } from './SectionHeader'
import { TechChip } from './TechChip'
import { Timeline } from './Timeline'

/** Hidden until src/content/experience.ts has an entry. */
export function Experience() {
  if (experience.length === 0) return null
  const items = [...experience].sort((a, b) => b.start.localeCompare(a.start))

  return (
    <section id="experience" className="scroll-mt-24 px-6 py-24 max-sm:px-4 max-sm:py-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeader title="Experience" />
        </Reveal>
        <Timeline
          items={items.map((x) => ({
            key: x.company + x.start,
            content: (
              <div className="surface p-6 max-sm:p-5">
                <p className="text-sm text-accent">{formatRange(x.start, x.end)}</p>
                <h3 className="mt-1.5 text-lg font-semibold text-ink">{x.role}</h3>
                <p className="mt-1 text-sm text-muted">
                  {[x.company, x.location].filter(Boolean).join(', ')}
                </p>
                <ul className="mt-4 flex flex-col gap-2">
                  {x.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-muted">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                      {h}
                    </li>
                  ))}
                </ul>
                {x.stack.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {x.stack.map((s) => (
                      <TechChip key={s} name={s} />
                    ))}
                  </div>
                )}
              </div>
            ),
          }))}
        />
      </div>
    </section>
  )
}
