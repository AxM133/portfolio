/** Small neutral label. Used for skills and project stack. */
export function Chip({ children }: { children: string }) {
  return <li className="rounded-md border border-line px-2.5 py-1 text-sm text-muted">{children}</li>
}

export function ChipList({ items, label }: { items: string[]; label?: string }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={label}>
      {items.map((item) => (
        <Chip key={item}>{item}</Chip>
      ))}
    </ul>
  )
}
