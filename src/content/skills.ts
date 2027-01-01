import type { SkillGroup } from './types'

export const skills: SkillGroup[] = [
  {
    label: 'Front end',
    icon: 'frontend',
    items: [
      'Angular',
      'TypeScript',
      'JavaScript',
      'Angular Material',
      'RxJS',
      'Chart.js',
      'HTML5',
      'CSS',
      'Sass',
      'Bootstrap',
      'Tailwind CSS',
    ],
  },
  {
    label: 'Back end',
    icon: 'backend',
    items: ['Node.js', 'Express', 'REST APIs', 'JWT', 'Multer', 'Nodemailer', 'C'],
  },
  {
    label: 'Databases',
    icon: 'database',
    items: ['MongoDB', 'Mongoose', 'MySQL', 'PostgreSQL'],
  },
  {
    label: 'Tools and testing',
    icon: 'tools',
    items: [
      'Git',
      'GitHub',
      'Docker',
      'Postman',
      'Jira',
      'npm',
      'Jasmine',
      'Karma',
      'VS Code',
    ],
  },
]
