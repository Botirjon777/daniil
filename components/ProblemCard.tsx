import type { Problem, SectionColor } from '@/types'
import { sectionColors } from '@/lib/colors'
import { RichText } from './MathBlock'

export default function ProblemCard({
  problem,
  color,
}: {
  problem: Problem
  color: SectionColor
}) {
  const theme = sectionColors[color]
  return (
    <div className={`rounded-lg p-6 ${theme.problemCard}`}>
      <h3 className={`text-xl font-semibold ${theme.problemTitle}`}>{problem.title}</h3>
      <div className="my-3 h-px bg-black/10" />
      <div className="space-y-2 leading-relaxed text-gray-800">
        {problem.statement.split('\n').map((line, i) => (
          <p key={i}>
            <RichText text={line} />
          </p>
        ))}
      </div>

      {problem.subproblems && problem.subproblems.length > 0 && (
        <ol className="mt-4 space-y-1.5 pl-1">
          {problem.subproblems.map((sp, i) => (
            <li key={i} className="flex gap-2 text-gray-800">
              <span className="font-semibold">{String.fromCharCode(97 + i)})</span>
              <RichText text={sp} />
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
