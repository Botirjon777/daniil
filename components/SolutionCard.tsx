'use client'

import { useState } from 'react'
import { ChevronDown, CheckCircle2, Lightbulb } from 'lucide-react'
import type { Problem } from '@/types'
import { MathBlock, RichText } from './MathBlock'
import InteractiveBlock from './InteractiveBlock'

// finalAnswer may be pure KaTeX, mixed prose + inline $...$, or plain prose.
function FinalAnswer({ value }: { value: string }) {
  if (value.includes('$')) return <RichText text={value} className="text-gray-900" />
  if (value.includes('\\')) return <MathBlock math={value} display />
  return <p className="text-gray-900">{value}</p>
}

export default function SolutionCard({ problem }: { problem: Problem }) {
  const [open, setOpen] = useState(true)

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between text-left"
      >
        <span className="flex items-center gap-2 font-semibold text-gray-800">
          <CheckCircle2 className="h-5 w-5 text-green-600" />
          Solution
        </span>
        <ChevronDown
          className={`h-5 w-5 text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="mt-4 space-y-5">
          {problem.interactive && (
            <InteractiveBlock spec={problem.interactive} />
          )}

          {problem.solution.map((step, i) => (
            <div key={i}>
              <div className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                {step.label}
              </div>
              {step.content && (
                <div className="mt-1 space-y-1 leading-relaxed text-gray-800">
                  {step.content.split('\n').map((line, j) => (
                    <p key={j}>
                      <RichText text={line} />
                    </p>
                  ))}
                </div>
              )}
              {step.math && (
                <div className="my-3">
                  <MathBlock math={step.math} display />
                </div>
              )}
              {step.interactive && (
                <div className="my-3">
                  <InteractiveBlock spec={step.interactive} />
                </div>
              )}
            </div>
          ))}

          {problem.finalAnswer && (
            <div className="rounded border border-gray-300 bg-gray-50 p-4">
              <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Answer
              </div>
              <FinalAnswer value={problem.finalAnswer} />
            </div>
          )}

          {problem.note && (
            <div className="flex gap-2 border-l-4 border-yellow-400 bg-yellow-50 p-3 text-sm italic text-gray-700">
              <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-yellow-500" />
              <span>
                <span className="font-semibold not-italic">Explanation tip: </span>
                <RichText text={problem.note} />
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
