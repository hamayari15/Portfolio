import { projects } from '../content'
import type { Media, ProjectDomain } from '../content'

/** A still image for a media item: a YouTube video uses its thumbnail. */
export function thumbnailSrc(m: Media): string {
  return m.type === 'youtube'
    ? `https://img.youtube.com/vi/${m.src}/hqdefault.jpg`
    : m.src
}

export const DOMAIN_LABEL: Record<ProjectDomain, string> = {
  fullstack: 'Full stack',
  frontend: 'Front end',
  backend: 'Back end',
}

/** Featured first. The grid and the previous / next links share this order. */
export const orderedProjects = [...projects].sort(
  (a, b) => Number(b.featured) - Number(a.featured),
)
