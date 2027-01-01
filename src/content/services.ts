import type { Service } from './types'

/** `example` is the id of a project that shows the service. */
export const services: Service[] = [
  {
    title: 'Web development',
    text: 'A complete web app, from the first idea to a working product: interface, API and database built together.',
    includes: [
      'Accounts, roles and dashboards',
      'Search, filters and statistics',
      'Emails and file uploads',
    ],
    stack: ['MongoDB', 'Express', 'Angular', 'Node.js'],
    example: 'flowboard',
  },
  {
    title: 'Front end',
    text: 'Clear, responsive interfaces that work as well on a phone as on a large screen.',
    includes: [
      'Responsive pages from your design or idea',
      'Forms, charts and drag and drop',
      'Sites in several languages',
    ],
    stack: ['Angular', 'React', 'TypeScript', 'Tailwind CSS'],
    example: 'carthage-to-sahara',
  },
  {
    title: 'Back end',
    text: 'The part behind the screen: the API, the data and the rules about who can do what.',
    includes: [
      'REST and GraphQL APIs',
      'Login and protected routes',
      'Database design',
    ],
    stack: ['Node.js', 'Express', 'GraphQL', 'MongoDB'],
    example: 'blog-api',
  },
]
