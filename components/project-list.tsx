import type { ProjectEntry } from '@/lib/resume'

type ProjectListProps = {
  items: readonly ProjectEntry[]
}

export function ProjectList({ items }: ProjectListProps) {
  return (
    <ul className="flex flex-col gap-8">
      {items.map((project) => (
        <li key={project.name} className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold">{project.name}</h3>
          <p className="font-mono text-sm text-background/70">{project.stack}</p>
          <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed text-background/80 marker:text-background/50">
            {project.highlights.map((highlight) => (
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
