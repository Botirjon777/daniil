'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { sectionMeta, sectionColors } from '@/lib/colors'

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex w-72 shrink-0 flex-col overflow-y-auto bg-gray-900 text-gray-100">
      <div className="border-b border-gray-800 px-5 py-5">
        <div className="text-sm font-semibold tracking-wide text-white">
          Probabilistic Methods
        </div>
        <div className="mt-1 text-xs text-gray-400">Danylo Bevziuk · 45564</div>
      </div>

      <nav className="flex-1 px-3 py-4">
        <p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-wider text-gray-500">
          Task Lists
        </p>
        <ul className="space-y-1">
          {sectionMeta.map((s) => {
            const active = pathname === `/section/${s.id}`
            const theme = sectionColors[s.color]
            const Icon = s.icon
            return (
              <li key={s.id}>
                <Link
                  href={`/section/${s.id}`}
                  className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                    active
                      ? `${theme.sidebarActive} font-medium text-white`
                      : 'border-l-4 border-transparent text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${theme.badge}`}
                  >
                    {s.id}
                  </span>
                  <span className="flex items-center gap-2">
                    <Icon aria-hidden className="h-4 w-4 shrink-0" />
                    <span>{s.title}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="border-t border-gray-800 px-5 py-4 text-[11px] leading-relaxed text-gray-500">
        Personal study tool · every problem includes a full, presentable
        solution.
      </div>
    </aside>
  )
}
