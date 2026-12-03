import type { Metadata } from 'next'
import Link from 'next/link'
import { ExperienceList } from '@/components/experience-list'
import { ProjectList } from '@/components/project-list'
import { Section } from '@/components/section'
import { SkillGroup } from '@/components/skill-group'
import { CONTACT, EDUCATION, EXPERIENCE, PROJECTS, SUMMARY, TECHNICAL_SKILLS } from '@/lib/resume'

export const metadata: Metadata = {
  title: 'Resume | Armaan Koyalkar',
  description: 'Full resume of Armaan Koyalkar, IT undergraduate in full-stack development, AI/ML, and DevOps.',
}

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-background p-6 text-foreground md:p-12">
      <article className="mx-auto flex w-full max-w-3xl flex-col gap-10 bg-foreground p-8 text-background md:p-14">
        <header className="flex flex-col gap-4">
          <Link
            href="/"
            className="w-fit font-mono text-sm uppercase tracking-widest text-background/70 underline decoration-background/30 underline-offset-4 transition-colors hover:text-background hover:decoration-background focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background"
          >
            Back to calling card
          </Link>
          <h1 className="text-balance text-5xl leading-none font-semibold tracking-tight md:text-6xl">
            Armaan Koyalkar
          </h1>
          <p className="text-background/70">{CONTACT.email}</p>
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
      </article>
    </main>
  )
}
