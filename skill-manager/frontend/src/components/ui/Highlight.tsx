interface HighlightProps {
  text: string
  query: string
  className?: string
}

export function Highlight({ text, query, className = '' }: HighlightProps) {
  if (!query.trim()) {
    return <span className={className}>{text}</span>
  }

  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const splitRegex = new RegExp(`(${escaped})`, 'gi')
  const testRegex = new RegExp(`^${escaped}$`, 'i')
  const parts = text.split(splitRegex)

  return (
    <span className={className}>
      {parts.map((part, i) =>
        testRegex.test(part) ? (
          <span key={i} className="bg-primary/30 text-foreground rounded px-0.5">
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </span>
  )
}