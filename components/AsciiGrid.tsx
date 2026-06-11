'use client'

export default function AsciiGrid({
  rows,
  cols,
  marked,
  rowLabels,
  colLabels,
}: {
  rows: number
  cols: number
  marked: [number, number][]
  rowLabels: string[]
  colLabels: string[]
}) {
  const isMarked = (r: number, c: number) =>
    marked.some(([mr, mc]) => mr === r && mc === c)

  return (
    <div className="inline-block overflow-x-auto rounded-md border border-gray-300 bg-gray-50 p-3 font-mono text-sm">
      <table className="border-collapse">
        <thead>
          <tr>
            <th className="px-2 py-1" />
            {Array.from({ length: cols }).map((_, c) => (
              <th key={c} className="px-2 py-1 text-center font-semibold text-gray-600">
                {colLabels[c] ?? c + 1}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, r) => (
            <tr key={r}>
              <th className="px-2 py-1 text-center font-semibold text-gray-600">
                {rowLabels[r] ?? r + 1}
              </th>
              {Array.from({ length: cols }).map((_, c) => {
                const on = isMarked(r, c)
                return (
                  <td
                    key={c}
                    className={`h-7 w-7 text-center ${
                      on ? 'bg-amber-200 font-bold text-amber-900' : 'text-gray-300'
                    }`}
                  >
                    {on ? 'X' : '.'}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
