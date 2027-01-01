import type { EducationEntry, ExperienceEntry } from './types'

/**
 * Each section stays hidden while its list is empty. Add an entry and the section appears.
 *
 * Example:
 * {
 *   company: 'Company name',
 *   role: 'Full-stack developer intern',
 *   location: 'Tunis, Tunisia',
 *   start: '2026-06',
 *   end: '2026-08',
 *   highlights: ['What you built and what it changed.'],
 *   stack: ['Angular', 'Node.js'],
 * }
 */
export const experience: ExperienceEntry[] = [
  {
    company: 'Centre National de l’Informatique (CNI)',
    role: 'End-of-studies internship, web development',
    start: '2024-10',
    end: '2024-12',
    highlights: [
      'Studied what LearniFy, a training management app, needed to do.',
      'Designed the solution with UML diagrams and defined its MVC architecture.',
      'Built the REST API routes with Express.js and connected them to the Angular interface.',
    ],
    stack: ['Angular', 'Express', 'Node.js', 'REST APIs'],
  },
  {
    company: 'Tunisie Telecom',
    role: 'Introductory internship',
    start: '2023-09',
    end: '2023-10',
    highlights: [
      'Took payments for telephone bills.',
      'Handled contract cancellations for landline, mobile and internet.',
    ],
    stack: [],
  },
  {
    company: 'La Poste Tunisienne',
    role: 'Seasonal employee',
    start: '2023-08',
    end: '2023-09',
    highlights: [
      'Opened and managed savings and current accounts.',
      'Processed national and international money transfers, such as Western Union and MoneyGram.',
    ],
    stack: [],
  },
]

/**
 * Example:
 * {
 *   institution: 'University name',
 *   degree: "Bachelor's degree",
 *   area: 'Computer Science',
 *   location: 'Tunis, Tunisia',
 *   start: '2022',
 *   end: '2025',
 * }
 */
export const education: EducationEntry[] = [
  {
    institution: 'Institut Maghrébin des Sciences Économiques et de Technologie',
    degree: 'BTS',
    area: 'Business Computing',
    start: '2022',
    end: '2024',
  },
  {
    institution: 'Faculté des Sciences Économiques et de Gestion de Mahdia',
    degree: 'First year of a bachelor’s degree',
    area: 'Business Computing',
    start: '2022',
    end: '2023',
  },
]
