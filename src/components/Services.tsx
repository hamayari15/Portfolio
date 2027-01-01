import { Link } from 'react-router-dom'
import { projects, services } from '../content'
import { Icon } from './Icon'
import { Reveal } from './Reveal'
import { SectionHeader } from './SectionHeader'
import { TechChip } from './TechChip'

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 px-6 py-24 max-sm:px-4 max-sm:py-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeader
            title="Services"
            description="What I can build for you, as a whole or one part at a time."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-6">
          {services.map((s, i) => {
            const example = projects.find((p) => p.id === s.example)
            return (
              <Reveal
                key={s.title}
                delay={(i % 3) * 0.06}
                // three cards on the first row, two wider ones on the second
                className={i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}
              >
                <div className="surface flex h-full flex-col p-6 max-sm:p-5">
                  <h3 className="text-2xl font-semibold text-ink">{s.title}</h3>
                  <p className="mt-3 text-muted">{s.text}</p>
                  <ul className="mt-5 flex flex-col gap-2.5">
                    {s.includes.map((item) => (
                      <li key={item} className="flex gap-3 text-ink">
                        <Icon size={18} width={2.4} className="mt-1 shrink-0 text-accent">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </Icon>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 mb-6 flex flex-wrap gap-2">
                    {s.stack.map((t) => (
                      <TechChip key={t} name={t} />
                    ))}
                  </div>
                  {example && (
                    <Link
                      to={`/project/${example.id}`}
                      className="mt-auto font-medium text-accent underline-offset-4 hover:underline"
                    >
                      Example: {example.name}
                    </Link>
                  )}
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
