type SkillGroupProps = {
  label: string
  items: readonly string[]
}

export function SkillGroup({ label, items }: SkillGroupProps) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-mono text-sm uppercase tracking-widest text-background/70">{label}</h2>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item} className="border border-background/30 px-3 py-1 font-mono text-sm">
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}
