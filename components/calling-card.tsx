import { Mail } from 'lucide-react'
import { SkillGroup } from '@/components/skill-group'

const CONTACT_EMAIL = 'armaankoyalkar@gmail.com'

const FULL_STACK_SKILLS = ['Python', 'JavaScript', 'React', 'Node.js', 'Express', 'MongoDB'] as const
const CLOUD_SKILLS = ['AWS', 'Docker', 'Terraform'] as const

export function CallingCard() {
  return (
    <article className="flex w-full max-w-3xl flex-col gap-10 bg-foreground p-8 text-background md:p-14">
      <header className="flex flex-col gap-4">
        <h1 className="text-balance text-5xl leading-none font-semibold tracking-tight md:text-7xl">
          Armaan Koyalkar
        </h1>
        <p className="text-balance font-mono text-sm uppercase tracking-widest text-background/70">
          Building practical technology solutions and always learning new ones
        </p>
        <p className="text-pretty text-lg leading-relaxed text-background/80 md:text-xl">
          IT undergraduate specializing in Full-Stack Development, AI/ML, and DevOps.
        </p>
      </header>

      <p className="text-pretty leading-relaxed text-background/80">
        I have hands-on experience building full-stack applications using Python, JavaScript, React,
        Node.js, Express, and MongoDB. I also work with AWS, Docker, Terraform, and cloud
        infrastructure. I&apos;m passionate about building practical technology solutions and
        continuously learning new technologies.
      </p>

      <div className="grid gap-8 sm:grid-cols-2">
        <SkillGroup label="Full-Stack" items={FULL_STACK_SKILLS} />
        <SkillGroup label="Cloud" items={CLOUD_SKILLS} />
      </div>

      <footer className="flex flex-col gap-3 border-t border-background/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-mono text-sm uppercase tracking-widest text-background/70">Get in touch</h2>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="inline-flex items-center gap-2 text-lg font-medium underline decoration-background/50 underline-offset-4 transition-colors hover:decoration-background focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background"
        >
          <Mail aria-hidden="true" className="size-5" />
          {CONTACT_EMAIL}
        </a>
      </footer>
    </article>
  )
}
