import type { EducationEntry, ExperienceEntry } from './types'

/**
 * Both sections (and their links in the header) stay hidden while their list
 * is empty. Add an entry and the section appears.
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
export const experience: ExperienceEntry[] = []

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
export const education: EducationEntry[] = []
