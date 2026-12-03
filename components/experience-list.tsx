import type { ExperienceEntry } from '@/lib/resume'

type ExperienceListProps = {
  items: readonly ExperienceEntry[]
}

export function ExperienceList({ items }: ExperienceListProps) {
  return (
    <ul className="flex flex-col gap-8">
      {items.map((entry) => (
        <li key={`${entry.role}-${entry.organization}`} className="flex flex-col gap-2">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-lg font-semibold">{entry.role}</h3>
            <p className="font-mono text-sm text-background/70">{entry.period}</p>
          </div>
          <p className="text-background/70">{entry.organization}</p>
          <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed text-background/80 marker:text-background/50">
            {entry.highlights.map((highlight) => (
              <li key={highlight} className="text-pretty">
                {highlight}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  )
}
