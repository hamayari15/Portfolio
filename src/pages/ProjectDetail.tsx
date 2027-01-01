import { Link, useNavigate, useParams } from 'react-router-dom'
import type { ProjectEntry } from '../content'
import { FlowDiagram } from '../components/FlowDiagram'
import { Icon } from '../components/Icon'
import { HeroMedia, MediaGallery } from '../components/MediaGallery'
import { ProjectCover } from '../components/ProjectCover'
import { RichText } from '../components/RichText'
import { TechChip } from '../components/TechChip'
import { orderedProjects } from '../lib/media'
import { scrollToSection } from '../lib/sections'
import { useBack } from '../lib/useBack'
import { useTitle } from '../lib/useTitle'
import { NotFound } from './NotFound'

export function ProjectDetail() {
  const { id } = useParams()
  const index = orderedProjects.findIndex((p) => p.id === id)
  if (index < 0) return <NotFound />
  // key: a fresh page per project, so an open picture never carries over
  return <ProjectPage key={id} index={index} />
}

function ProjectPage({ index }: { index: number }) {
  const back = useBack()
  const navigate = useNavigate()
  const count = orderedProjects.length
  const p = orderedProjects[index]
  const [cover, ...rest] = p.media ?? []
  useTitle(p.name)

  return (
    <article className="mx-auto max-w-4xl px-6 pt-28 pb-20 max-sm:px-4">
      <Link
        to="/"
        onClick={back}
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
      >
        <Icon size={15} width={2.2}>
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </Icon>
        Back
      </Link>

      <h1 className="mt-7 text-[clamp(2.1rem,5vw,3.4rem)] font-semibold text-ink">
        {p.name}
      </h1>
      <p className="mt-3 text-accent">
        {p.context}, {p.period}
      </p>
      <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-muted max-sm:text-base">
        {p.tagline}
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        {p.links.map((l, i) => (
          <a
            key={l.url}
            className={`btn ${i === 0 ? 'btn-primary' : ''}`}
            href={l.url}
            target="_blank"
            rel="noreferrer"
          >
            {l.label}
            <Icon size={14} width={2.2}>
              <path d="M7 17 17 7M8 7h9v9" />
            </Icon>
          </a>
        ))}
      </div>

      <HeroMedia item={cover} />

      <div className="mt-10 flex max-w-[68ch] flex-col gap-4">
        {p.description.map((text) => (
          <p key={text} className="leading-relaxed text-muted">
            <RichText text={text} />
          </p>
        ))}
      </div>

      <h2 className="mt-12 text-2xl font-semibold text-ink">Highlights</h2>
      <ul className="mt-5 flex max-w-[68ch] flex-col gap-3">
        {p.highlights.map((h) => (
          <li key={h} className="flex gap-3 text-muted">
            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
            <span>
              <RichText text={h} />
            </span>
          </li>
        ))}
      </ul>

      {p.flow && (
        <>
          <h2 className="mt-12 text-2xl font-semibold text-ink">How it works</h2>
          <FlowDiagram
            steps={p.flow}
            label={`How a request moves through ${p.name}: ${p.flow
              .map((s) => s.label)
              .join(', then ')}.`}
          />
        </>
      )}

      {(rest.length > 0 || p.phones) && (
        <>
          <h2 className="mt-12 text-2xl font-semibold text-ink">Screenshots</h2>
          {rest.length > 0 && <MediaGallery media={rest} />}
          {p.phones && <MediaGallery media={p.phones} phone />}
        </>
      )}

      <h2 className="mt-12 text-2xl font-semibold text-ink">Built with</h2>
      <div className="mt-5 flex flex-wrap gap-2">
        {p.stack.map((s) => (
          <TechChip key={s} name={s} />
        ))}
      </div>

      {count > 1 && (
        <nav
          aria-label="More projects"
          className="mt-14 grid grid-cols-2 gap-4 max-sm:grid-cols-1"
        >
          <AdjacentProject
            project={orderedProjects[(index - 1 + count) % count]}
            label="Previous project"
          />
          <AdjacentProject
            project={orderedProjects[(index + 1) % count]}
            label="Next project"
            next
          />
        </nav>
      )}

      <Link
        to="/"
        onClick={(e) => {
          e.preventDefault()
          navigate('/')
          window.setTimeout(() => scrollToSection('projects'), 80)
        }}
        className="mt-8 inline-block text-sm font-medium text-accent hover:text-accent-hover"
      >
        See all projects
      </Link>
    </article>
  )
}

function AdjacentProject({
  project: p,
  label,
  next,
}: {
  project: ProjectEntry
  label: string
  next?: boolean
}) {
  return (
    <Link
      to={`/project/${p.id}`}
      className={`surface group flex items-center gap-4 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent ${
        next ? 'flex-row-reverse text-right' : ''
      }`}
    >
      <ProjectCover project={p} iconSize={18} className="h-16 w-24 shrink-0 rounded-lg" />
      <span className="min-w-0">
        <span className="block text-sm text-faint">{label}</span>
        <span className="mt-0.5 block truncate font-semibold text-ink transition-colors group-hover:text-accent">
          {p.name}
        </span>
      </span>
    </Link>
  )
}
