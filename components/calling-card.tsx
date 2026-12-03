import Link from 'next/link'
import { CARD_FOCUS, CONTACT, HEADLINE, TAGLINE } from '@/lib/resume'

const LINK_CLASS =
  'inline-flex items-center gap-2 text-lg font-medium underline decoration-background/50 underline-offset-4 transition-colors hover:decoration-background focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background'

export function CallingCard() {
  return (
    <article className="flex w-full max-w-xl flex-col gap-8 bg-foreground p-8 text-background md:p-12">
      <header className="flex flex-col gap-4">
        <h1 className="text-balance text-5xl leading-none font-semibold tracking-tight md:text-6xl">
          Armaan Koyalkar
        </h1>
        <p className="text-balance font-mono text-sm uppercase tracking-widest text-background/70">
          {TAGLINE}
        </p>
      </header>

      <p className="text-pretty text-lg leading-relaxed text-background/80 md:text-xl">{HEADLINE}</p>

      <ul className="flex flex-wrap gap-2" aria-label="Focus areas">
        {CARD_FOCUS.map((item) => (
          <li key={item} className="border border-background/30 px-3 py-1 font-mono text-sm">
            {item}
          </li>
        ))}
      </ul>

      <footer className="flex flex-col gap-4 border-t border-background/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <a href={`mailto:${CONTACT.email}`} className={LINK_CLASS}>
          {CONTACT.email}
        </a>
        <Link href="/resume" className="font-mono text-sm uppercase tracking-widest text-background/70 underline decoration-background/30 underline-offset-4 transition-colors hover:text-background hover:decoration-background focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background">
          View full resume
        </Link>
      </footer>
    </article>
  )
}
