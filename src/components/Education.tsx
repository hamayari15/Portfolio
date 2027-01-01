import { education } from '../content'
import { Reveal } from './Reveal'
import { SectionHeader } from './SectionHeader'
import { Timeline } from './Timeline'

/** Hidden until src/content/experience.ts has an education entry. */
export function Education() {
  if (education.length === 0) return null
  const items = [...education].sort((a, b) => b.start.localeCompare(a.start))

  return (
    <section id="education" className="scroll-mt-24 px-6 py-24 max-sm:px-4 max-sm:py-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeader title="Education" />
        </Reveal>
        <Timeline
          items={items.map((e) => ({
            key: e.degree + e.start,
            content: (
              <div className="surface flex flex-wrap items-center justify-between gap-x-6 gap-y-2 p-5">
                <div>
                  <h3 className="text-lg font-semibold text-ink">
                    {e.degree}, {e.area}
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {[e.institution, e.location].filter(Boolean).join(', ')}
                  </p>
                </div>
                <p className="text-sm text-accent">
                  {e.start} to {e.end}
                </p>
              </div>
            ),
          }))}
        />
      </div>
    </section>
  )
}
