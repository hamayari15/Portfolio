import { Link } from 'react-router-dom'
import type { ProjectEntry } from '../content'
import { DOMAIN_LABEL } from '../lib/media'
import { Icon } from './Icon'
import { ProjectCover } from './ProjectCover'
import { TechChip } from './TechChip'

/** Grid card. The details live on the project's own page. */
export function ProjectCard({ project: p }: { project: ProjectEntry }) {
  return (
    <Link
      to={`/project/${p.id}`}
      className="surface group flex h-full flex-col p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-[var(--shadow-card)]"
    >
      <div className="overflow-hidden rounded-xl border border-line-soft">
        <ProjectCover
          project={p}
          className="aspect-[16/9] w-full transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>

      <p className="mt-4 text-sm text-accent">
        {DOMAIN_LABEL[p.domain]}
        <span className="text-faint">, {p.period}</span>
      </p>
      <h3 className="mt-1 text-lg font-semibold text-ink transition-colors group-hover:text-accent">
        {p.name}
      </h3>
      <p className="mt-2 flex-1 text-muted">{p.tagline}</p>

      <div className="mt-5 flex flex-wrap items-center gap-1.5">
        {p.stack.slice(0, 3).map((s) => (
          <TechChip key={s} name={s} plain />
        ))}
      </div>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
        View project
        <Icon
          size={14}
          width={2.2}
          className="transition-transform duration-300 group-hover:translate-x-1"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </Icon>
      </span>
    </Link>
  )
}
