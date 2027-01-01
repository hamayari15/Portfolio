/**
 * Content schema. Everything the site shows is written in the sibling files
 * (profile.ts, skills.ts, projects.ts, experience.ts). Components only read it.
 */

export interface Link {
  label: string
  url: string
}

/** A picture (path under public/) or a YouTube video (`src` is the video ID). */
export interface Media {
  type: 'image' | 'youtube'
  src: string
  alt: string
  caption?: string
}

export interface Profile {
  name: string
  /** Letters shown in the header. */
  initials: string
  role: string
  /** Short phrases typed one after another in the hero. */
  descriptors: string[]
  /** One sentence under the role. */
  tagline: string
  /** Paragraphs of the About section. */
  about: string[]
  /** Shown with a green dot in the hero. Remove it to hide the line. */
  availability?: string
  /** Spoken languages, shown in the About section. */
  languages: { name: string; level: string }[]
  location: string
  email: string
  phone?: string
  github: Link
  linkedin?: Link
  facebook?: Link
  instagram?: Link
  /** Path under public/, e.g. '/resume.pdf'. The Resume buttons appear once it is set. */
  resumeUrl?: string
}

export interface Stat {
  label: string
  value: string
  target: 'projects' | 'skills'
}

export type ProjectDomain = 'fullstack' | 'frontend' | 'backend'

export interface ProjectEntry {
  /** URL slug: the page is /project/<id>. */
  id: string
  name: string
  /** One or two sentences for the card and the top of the project page. */
  tagline: string
  /** e.g. 'Team project'. */
  context: string
  period: string
  domain: ProjectDomain
  /** Featured projects come first and appear in the hero. */
  featured: boolean
  /** Paragraphs. Wrap code in `backticks`. */
  description: string[]
  highlights: string[]
  /** The path of one request, drawn as a chain of boxes. */
  flow?: { label: string; detail: string }[]
  /** Desktop screenshots. The first one is the cover. */
  media?: Media[]
  /** Phone screenshots, shown in their own row. */
  phones?: Media[]
  links: Link[]
  stack: string[]
}

export interface SkillGroup {
  label: string
  icon: 'languages' | 'frontend' | 'backend' | 'database' | 'tools' | 'hosting'
  items: string[]
}

export interface Service {
  title: string
  text: string
  includes: string[]
  stack: string[]
  /** Id of a project that shows it. */
  example?: string
}

export interface ExperienceEntry {
  company: string
  role: string
  location?: string
  /** 'YYYY-MM' */
  start: string
  /** 'YYYY-MM' or 'present' */
  end: string
  highlights: string[]
  stack: string[]
}

export interface EducationEntry {
  institution: string
  degree: string
  area: string
  location?: string
  /** 'YYYY' */
  start: string
  /** 'YYYY' or 'present' */
  end: string
}
