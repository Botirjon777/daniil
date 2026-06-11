'use client'

import type { TwoWayData } from '@/types'

export default function TwoWayTable({ data }: { data: TwoWayData }) {
  const { rowLabel, colLabel, rowCategories, colCategories, counts } = data

  const rowTotals = counts.map((row) => row.reduce((a, b) => a + b, 0))
  const colTotals = colCategories.map((_, c) =>
    counts.reduce((sum, row) => sum + row[c], 0)
  )
  const grand = rowTotals.reduce((a, b) => a + b, 0)

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse text-sm">
        <thead>
          <tr>
            <th className="border border-gray-300 bg-gray-100 px-3 py-2 text-left text-xs font-semibold text-gray-500">
              {rowLabel} \ {colLabel}
            </th>
            {colCategories.map((c) => (
              <th
                key={c}
                className="border border-gray-300 bg-gray-100 px-3 py-2 text-center font-semibold text-gray-700"
              >
                {c}
              </th>
            ))}
            <th className="border border-gray-300 bg-gray-200 px-3 py-2 text-center font-semibold text-gray-700">
              Total
            </th>
          </tr>
        </thead>
        <tbody>
          {rowCategories.map((rc, r) => (
            <tr key={rc}>
              <th className="border border-gray-300 bg-gray-100 px-3 py-2 text-left font-semibold text-gray-700">
                {rc}
              </th>
              {colCategories.map((_, c) => (
                <td key={c} className="border border-gray-300 px-3 py-2 text-center text-gray-800">
                  {counts[r][c]}
                </td>
              ))}
              <td className="border border-gray-300 bg-gray-50 px-3 py-2 text-center font-semibold text-gray-700">
                {rowTotals[r]}
              </td>
            </tr>
          ))}
          <tr>
            <th className="border border-gray-300 bg-gray-200 px-3 py-2 text-left font-semibold text-gray-700">
              Total
            </th>
            {colTotals.map((t, c) => (
              <td
                key={c}
                className="border border-gray-300 bg-gray-50 px-3 py-2 text-center font-semibold text-gray-700"
              >
                {t}
              </td>
            ))}
            <td className="border border-gray-300 bg-gray-200 px-3 py-2 text-center font-bold text-gray-800">
              {grand}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
