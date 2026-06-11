import { notFound } from 'next/navigation'
import { getSection, sections } from '@/data/sections'
import { sectionColors, sectionMeta } from '@/lib/colors'
import ProblemCard from '@/components/ProblemCard'
import SolutionCard from '@/components/SolutionCard'

export function generateStaticParams() {
  return sections.map((s) => ({ id: String(s.id) }))
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const section = getSection(Number(id))
  if (!section) notFound()

  const theme = sectionColors[section.color]
  const Icon = sectionMeta.find((m) => m.id === section.id)!.icon

  return (
    <div className="mx-auto max-w-4xl px-6 py-8">
      <div className={`mb-1 h-1.5 w-20 rounded-full ${theme.bar}`} />
      <h2 className="flex items-center gap-3 text-3xl font-bold text-gray-800">
        <Icon aria-hidden className={`h-7 w-7 shrink-0 ${theme.accentText}`} />
        <span>
          <span className={theme.accentText}>List {section.id}</span> — {section.title}
        </span>
      </h2>
      <p className="mt-1 text-gray-500">{section.subtitle}</p>

      <div className="mt-8 space-y-12">
        {section.problems.map((problem) => (
          <section key={problem.id} className="space-y-4 scroll-mt-20" id={`p-${problem.id}`}>
            <ProblemCard problem={problem} color={section.color} />
            <SolutionCard problem={problem} />
          </section>
        ))}
      </div>

      {section.problems.length === 0 && (
        <p className="mt-8 rounded-lg border border-dashed border-gray-300 bg-white p-6 text-gray-400">
          Content for this section is being prepared.
        </p>
      )}
    </div>
  )
}
