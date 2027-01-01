import { useState } from 'react'
import type { ProjectDomain } from '../content'
import { DOMAIN_LABEL, orderedProjects } from '../lib/media'
import { ProjectCard } from './ProjectCard'
import { Reveal } from './Reveal'
import { SectionHeader } from './SectionHeader'

type Filter = ProjectDomain | 'all'

const FILTERS: { id: Filter; label: string; count: number }[] = [
  { id: 'all' as Filter, label: 'All', count: orderedProjects.length },
  ...(['fullstack', 'frontend', 'backend'] as const).map((id) => ({
    id,
    label: DOMAIN_LABEL[id],
    count: orderedProjects.filter((p) => p.domain === id).length,
  })),
].filter((f) => f.count > 0)

export function Projects() {
  const [filter, setFilter] = useState<Filter>('all')
  const visible = orderedProjects.filter(
    (p) => filter === 'all' || p.domain === filter,
  )

  return (
    <section id="projects" className="scroll-mt-24 px-6 py-24 max-sm:px-4 max-sm:py-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeader
            title="Projects"
            description="Full-stack apps first, then the smaller projects I built to learn and practise."
          />
        </Reveal>

        <Reveal delay={0.04}>
          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`min-h-10 cursor-pointer rounded-full border px-4 text-sm font-medium transition-colors ${
                  filter === f.id
                    ? 'border-accent bg-accent-soft text-accent'
                    : 'border-line text-muted hover:border-accent hover:text-accent'
                }`}
              >
                {f.label} ({f.count})
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {visible.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.05}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
