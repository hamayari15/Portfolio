import type { ReactNode } from 'react'
import { profile } from '../content'

export interface Social {
  label: string
  value: string
  href: string
  icon: ReactNode
}

const ICONS = {
  Email: <path d="M4 6h16v12H4zM4 7l8 6 8-6" />,
  Phone: (
    <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1.5 1.5 0 0 1 1.5-.4 11 11 0 0 0 3.4.5 1.5 1.5 0 0 1 1.5 1.5V20a1.5 1.5 0 0 1-1.5 1.5A17.5 17.5 0 0 1 3 4.5 1.5 1.5 0 0 1 4.5 3H7.6a1.5 1.5 0 0 1 1.5 1.5 11 11 0 0 0 .5 3.4 1.5 1.5 0 0 1-.4 1.5z" />
  ),
  GitHub: (
    <path d="M9 19c-4 1.5-4-2-6-2m12 4v-3.5a3 3 0 0 0-.9-2.5c3-.3 6-1.5 6-6.5a5 5 0 0 0-1.4-3.5 4.6 4.6 0 0 0-.1-3.5s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.1 1.7 5 2 5 2a4.6 4.6 0 0 0-.1 3.5A5 5 0 0 0 3.5 9c0 5 3 6.2 6 6.5a3 3 0 0 0-.9 2.3V21" />
  ),
  LinkedIn: (
    <path d="M4 9h3v11H4zM5.5 4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2zM10 9h3v1.6c.5-.9 1.6-1.9 3.4-1.9 2.4 0 3.6 1.5 3.6 4.4V20h-3v-5.4c0-1.5-.5-2.4-1.8-2.4-1 0-1.6.7-1.9 1.4-.1.2-.1.6-.1.9V20h-3z" />
  ),
  Facebook: <path d="M14.5 21v-7.5h2.8l.5-3.3h-3.3V8.1c0-1 .4-1.7 1.8-1.7H18V3.4A17 17 0 0 0 15.5 3.2c-2.6 0-4.3 1.6-4.3 4.4v2.6H8.3v3.3h2.9V21z" />,
  Instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17 7h.01" />
    </>
  ),
}

/** Every way to reach him that is filled in profile.ts, in display order. */
export const socials: Social[] = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: ICONS.Email,
  },
  ...(profile.phone
    ? [
        {
          label: 'Phone',
          value: profile.phone,
          href: `tel:${profile.phone.replace(/[^+\d]/g, '')}`,
          icon: ICONS.Phone,
        },
      ]
    : []),
  ...(
    [
      ['GitHub', profile.github],
      ['LinkedIn', profile.linkedin],
      ['Facebook', profile.facebook],
      ['Instagram', profile.instagram],
    ] as const
  ).flatMap(([label, link]) =>
    link ? [{ label, value: link.label, href: link.url, icon: ICONS[label] }] : [],
  ),
]

export const isExternal = (href: string) => href.startsWith('http')
