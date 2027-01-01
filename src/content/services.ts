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
  {
    title: 'DevOps',
    text: 'Getting the app off my computer and in front of people, in a way that is easy to repeat.',
    includes: [
      'Apps packaged with Docker',
      'Sites put online with Vercel, Netlify or GitHub Pages',
      'Clean Git history and branches on GitHub',
    ],
    stack: ['Docker', 'Git', 'GitHub', 'Vercel', 'Netlify'],
    example: 'carthage-to-sahara',
  },
  {
    title: 'Testing',
    text: 'Checking that each part does its job, so a change in one place does not break another.',
    includes: [
      'Unit tests for Angular components',
      'API requests tested one by one or as a full run',
      'Login, errors and permissions checked too',
    ],
    stack: ['Jasmine', 'Karma', 'Postman', 'Bruno'],
    example: 'blog-api',
  },
]
