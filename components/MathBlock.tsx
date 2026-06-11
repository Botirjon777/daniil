'use client'

import katex from 'katex'

const SETTINGS = { throwOnError: false, strict: 'ignore' as const }

function render(math: string, displayMode: boolean): string {
  try {
    return katex.renderToString(math, { ...SETTINGS, displayMode })
  } catch {
    return math
  }
}

export function MathBlock({ math, display = false }: { math: string; display?: boolean }) {
  const html = render(math, display)
  if (display) {
    return <div className="katex-display-wrap" dangerouslySetInnerHTML={{ __html: html }} />
  }
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}

/**
 * Renders a string that may contain inline math delimited by $...$.
 * Plain segments are rendered as text, $...$ segments as inline KaTeX.
 */
export function RichText({ text, className }: { text: string; className?: string }) {
  const parts = text.split(/(\$[^$]+\$)/g)
  return (
    <span className={className}>
      {parts.map((part, i) => {
        if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
          return (
            <span
              key={i}
              dangerouslySetInnerHTML={{ __html: render(part.slice(1, -1), false) }}
            />
          )
        }
        return <span key={i}>{part}</span>
      })}
    </span>
  )
}

export default MathBlock
