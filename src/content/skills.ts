import type { SkillGroup } from './types'

export const skills: SkillGroup[] = [
  {
    label: 'Languages',
    icon: 'languages',
    items: ['JavaScript', 'TypeScript', 'Java', 'C', 'SQL', 'HTML5', 'CSS'],
  },
  {
    label: 'Front end',
    icon: 'frontend',
    items: [
      'Angular',
      'React',
      'AJAX',
      'Angular Material',
      'RxJS',
      'Chart.js',
      'Sass',
      'Bootstrap',
      'Tailwind CSS',
    ],
  },
  {
    label: 'Back end',
    icon: 'backend',
    items: [
      'Node.js',
      'Express',
      'Next.js',
      'REST APIs',
      'GraphQL',
      'WebSocket',
      'JWT',
      'Multer',
      'Nodemailer',
    ],
  },
  {
    label: 'Databases',
    icon: 'database',
    items: [
      'MongoDB',
      'Mongoose',
      'MySQL',
      'PostgreSQL',
      'MongoDB Compass',
      'MySQL Workbench',
    ],
  },
  {
    label: 'Tools and testing',
    icon: 'tools',
    items: [
      'VS Code',
      'Postman',
      'Bruno',
      'XAMPP',
      'npm',
      'Jasmine',
      'Karma',
      'StarUML',
      'Visual Paradigm',
    ],
  },
  {
    label: 'Teamwork and hosting',
    icon: 'hosting',
    items: ['Git', 'GitHub', 'Docker', 'Jira', 'MS Teams', 'Vercel', 'Netlify'],
  },
]
