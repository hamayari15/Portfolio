import { useState } from 'react'
import { profile } from '../content'
import { isExternal, socials } from '../lib/socials'
import { Icon } from './Icon'
import { Reveal } from './Reveal'
import { SectionHeader } from './SectionHeader'

interface FormState {
  name: string
  message: string
}
type Errors = Partial<Record<keyof FormState, string>>

function validate(f: FormState): Errors {
  const e: Errors = {}
  if (!f.name.trim()) e.name = 'Please enter your name.'
  if (f.message.trim().length < 10) e.message = 'Please write a short message.'
  return e
}

/**
 * The form has no server behind it: it opens the visitor's email app with the
 * message filled in.
 */
export function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [opened, setOpened] = useState(false)

  const set =
    (k: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((f) => ({ ...f, [k]: e.target.value }))
      if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }))
    }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    const subject = encodeURIComponent(`Message from ${form.name.trim()}`)
    const body = encodeURIComponent(form.message.trim())
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setOpened(true)
  }

  return (
    <section id="contact" className="scroll-mt-24 px-6 py-24 max-sm:px-4 max-sm:py-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeader
            title="Contact"
            description="Have a project in mind, or want to build something together? Write to me."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-[0.8fr_1.2fr] gap-8 max-lg:grid-cols-1">
          <Reveal className="flex flex-col gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={isExternal(s.href) ? '_blank' : undefined}
                rel={isExternal(s.href) ? 'noreferrer' : undefined}
                className="surface flex items-center gap-4 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-inset text-accent">
                  <Icon width={1.9}>{s.icon}</Icon>
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-faint">{s.label}</span>
                  <span className="block truncate text-ink">{s.value}</span>
                </span>
              </a>
            ))}
            <p className="mt-1 px-1 text-sm text-muted">Based in {profile.location}.</p>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} noValidate className="surface p-7 max-sm:p-5">
              <div className="grid gap-5">
                <label className="flex flex-col gap-2">
                  <span className="text-base font-medium text-ink">Name</span>
                  <input
                    className="field-input"
                    value={form.name}
                    onChange={set('name')}
                    placeholder="Your name"
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && (
                    <span className="text-sm text-danger">{errors.name}</span>
                  )}
                </label>
              </div>

              <label className="mt-5 flex flex-col gap-2">
                <span className="text-base font-medium text-ink">Message</span>
                <textarea
                  className="field-input min-h-40 resize-y"
                  value={form.message}
                  onChange={set('message')}
                  placeholder="What would you like to talk about?"
                  aria-invalid={!!errors.message}
                />
                {errors.message && (
                  <span className="text-sm text-danger">{errors.message}</span>
                )}
              </label>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button type="submit" className="btn btn-primary">
                  Write the email
                </button>
                <p className="text-sm text-muted" role="status">
                  {opened
                    ? `If nothing opened, write to ${profile.email}.`
                    : 'Opens your email app with the message ready to send.'}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
