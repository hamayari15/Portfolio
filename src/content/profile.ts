import type { Profile, Stat } from './types'
import { projects } from './projects'
import { skills } from './skills'

export const profile: Profile = {
  name: 'Mohamed Ayari',
  initials: 'MA',
  role: 'MEAN Stack Web Developer',
  descriptors: ['Angular front ends', 'Express REST APIs', 'MongoDB data models'],
  tagline:
    'I build fast, responsive web apps with MongoDB, Express.js, Angular and Node.js.',
  about: [
    'I’m a MEAN stack developer from Ariana, Tunisia. I work on both sides of an app: designing the API and the data behind it, then building the Angular interface people actually use.',
    'I enjoy turning ideas into clean, working products, and I’m happiest on projects that push me to learn something new.',
  ],
  availability: 'Open to collaborating on new projects',
  location: 'Ariana, Tunisia',
  email: 'mohamed.ayarii1507@gmail.com',
  github: { label: '@hamayari15', url: 'https://github.com/hamayari15' },
  facebook: { label: 'hamaayari15', url: 'https://www.facebook.com/hamaayari15' },
  instagram: {
    label: '@mohamedayarii15',
    url: 'https://www.instagram.com/mohamedayarii15',
  },
  // To add later:
  // linkedin: { label: '/in/...', url: 'https://www.linkedin.com/in/...' },
  // phone: '+216 ...',
  // resumeUrl: '/resume.pdf', (put the file in public/)
}

/** Counted from the content, so they stay true as projects and skills are added. */
export const stats: Stat[] = [
  { label: 'Projects', value: String(projects.length), target: 'projects' },
  {
    label: 'Full-stack apps',
    value: String(projects.filter((p) => p.domain === 'fullstack').length),
    target: 'projects',
  },
  {
    label: 'Technologies',
    value: String(skills.reduce((n, g) => n + g.items.length, 0)),
    target: 'skills',
  },
]
