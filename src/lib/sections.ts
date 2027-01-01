import { education, experience } from '../content'

export type SectionId =
  | 'home'
  | 'about'
  | 'experience'
  | 'education'
  | 'projects'
  | 'skills'
  | 'contact'

const ALL: { id: SectionId; label: string; show: boolean }[] = [
  { id: 'home', label: 'Home', show: true },
  { id: 'about', label: 'About', show: true },
  { id: 'experience', label: 'Experience', show: experience.length > 0 },
  { id: 'education', label: 'Education', show: education.length > 0 },
  { id: 'projects', label: 'Projects', show: true },
  { id: 'skills', label: 'Skills', show: true },
  { id: 'contact', label: 'Contact', show: true },
]

/** Header links, in page order. Sections without content are left out. */
export const NAV = ALL.filter((s) => s.show)

/** Smooth-scroll to a section by id (honors CSS scroll-margin-top). */
export function scrollToSection(id: SectionId): void {
  if (id === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
