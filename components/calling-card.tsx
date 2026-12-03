import { Mail, MapPin, Phone } from 'lucide-react'
import { ExperienceList } from '@/components/experience-list'
import { ProjectList } from '@/components/project-list'
import { Section } from '@/components/section'
import { SkillGroup } from '@/components/skill-group'
import {
  EDUCATION,
  EXPERIENCE,
  HEADLINE,
  PROJECTS,
  SUMMARY,
  TAGLINE,
  TECHNICAL_SKILLS,
  CONTACT,
} from '@/lib/resume'

const CONTACT_LINK_CLASS =
  'inline-flex items-center gap-2 text-lg font-medium underline decoration-background/50 underline-offset-4 transition-colors hover:decoration-background focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background'

export function CallingCard() {
  return (
    <article className="flex w-full max-w-3xl flex-col gap-10 bg-foreground p-8 text-background md:p-14">
      <header className="flex flex-col gap-4">
        <h1 className="text-balance text-5xl leading-none font-semibold tracking-tight md:text-7xl">
          Armaan Koyalkar
        </h1>
        <p className="text-balance font-mono text-sm uppercase tracking-widest text-background/70">
          {TAGLINE}
        </p>
        <p className="text-pretty text-lg leading-relaxed text-background/80 md:text-xl">{HEADLINE}</p>
      </header>

      <Section title="Summary">
        <p className="text-pretty leading-relaxed text-background/80">{SUMMARY}</p>
      </Section>

      <Section title="Experience">
        <ExperienceList items={EXPERIENCE} />
      </Section>

      <Section title="Projects">
        <ProjectList items={PROJECTS} />
      </Section>

      <Section title="Technical skills">
        <div className="grid gap-8 sm:grid-cols-2">
          {TECHNICAL_SKILLS.map((category) => (
            <SkillGroup key={category.label} label={category.label} items={category.items} />
          ))}
        </div>
      </Section>

      <Section title="Education">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="text-lg font-semibold">{EDUCATION.degree}</h3>
          <p className="font-mono text-sm text-background/70">{EDUCATION.period}</p>
        </div>
        <p className="text-background/70">{EDUCATION.school}</p>
      </Section>

      <Section title="Get in touch">
        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
          <p className="inline-flex items-center gap-2 text-background/80">
            <MapPin aria-hidden="true" className="size-5" />
            {CONTACT.location}
          </p>
          <a href={CONTACT.phoneHref} className={CONTACT_LINK_CLASS}>
            <Phone aria-hidden="true" className="size-5" />
            {CONTACT.phone}
          </a>
          <a href={`mailto:${CONTACT.email}`} className={CONTACT_LINK_CLASS}>
            <Mail aria-hidden="true" className="size-5" />
            {CONTACT.email}
          </a>
        </div>
      </Section>
    </article>
  )
}
