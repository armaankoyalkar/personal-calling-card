import type { ReactNode } from 'react'

type SectionProps = {
  title: string
  children: ReactNode
}

export function Section({ title, children }: SectionProps) {
  return (
    <section className="flex flex-col gap-4 border-t border-background/20 pt-6">
      <h2 className="font-mono text-sm uppercase tracking-widest text-background/70">{title}</h2>
      {children}
    </section>
  )
}
