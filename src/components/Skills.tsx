import type { ReactNode } from 'react'
import { skills } from '../content'
import type { SkillGroup } from '../content'
import { Icon } from './Icon'
import { Reveal } from './Reveal'
import { SectionHeader } from './SectionHeader'
import { TechChip } from './TechChip'

const GROUP_ICON: Record<SkillGroup['icon'], ReactNode> = {
  languages: <path d="M5 5h14M12 5v14M9 19h6M5 5v3M19 5v3" />,
  hosting: (
    <path d="M17.5 19h-11a4.5 4.5 0 1 1 .7-8.9A6 6 0 0 1 19 12.5a3.3 3.3 0 0 1-1.5 6.5z" />
  ),
  frontend: <path d="M8 6L3 12l5 6M16 6l5 6-5 6" />,
  backend: (
    <>
      <rect x="3" y="4" width="18" height="7" rx="2" />
      <rect x="3" y="13" width="18" height="7" rx="2" />
      <path d="M7 7.5h.01M7 16.5h.01" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </>
  ),
  tools: (
    <path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3.5 17.3a2.2 2.2 0 0 0 3.2 3.2l5.8-5.8a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.5-.5-.5-2.5z" />
  ),
}

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 px-6 py-24 max-sm:px-4 max-sm:py-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeader
            title="Skills"
            description="The languages, frameworks and tools I work with."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {skills.map((g, i) => (
            <Reveal key={g.label} delay={(i % 3) * 0.06}>
              <div className="surface h-full p-6 max-sm:p-5">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-inset text-accent">
                    <Icon size={19} width={1.8}>
                      {GROUP_ICON[g.icon]}
                    </Icon>
                  </span>
                  <h3 className="text-lg font-semibold text-ink">{g.label}</h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <TechChip key={item} name={item} />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
