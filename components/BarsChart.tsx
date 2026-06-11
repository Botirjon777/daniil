'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LabelList,
  Cell,
  ResponsiveContainer,
} from 'recharts'
import type { BarItem } from '@/types'

const PALETTE = [
  '#3b82f6',
  '#8b5cf6',
  '#10b981',
  '#f59e0b',
  '#ef4444',
  '#14b8a6',
  '#6366f1',
  '#ec4899',
]

export default function BarsChart({
  title,
  bars,
  format = 'fraction',
}: {
  title?: string
  bars: BarItem[]
  format?: 'percent' | 'fraction' | 'int'
}) {
  const data = bars.map((b) => ({ ...b }))
  const max = Math.max(...bars.map((b) => b.value), format === 'int' ? 1 : 0.0001)
  const domainMax = format === 'int' ? max * 1.15 : 1

  const fmt = (v: any) => {
    const n = Number(v)
    if (format === 'percent') return `${(n * 100).toFixed(1)}%`
    if (format === 'int') return n.toLocaleString()
    return n.toFixed(3)
  }

  // taller charts when there are many bars (horizontal layout reads better)
  const horizontal = bars.length > 5
  const height = horizontal ? Math.max(180, bars.length * 38) : 240

  return (
    <div className="rounded-md border border-gray-200 bg-white p-4">
      {title && <div className="mb-2 text-sm font-semibold text-gray-700">{title}</div>}
      <ResponsiveContainer width="100%" height={height}>
        {horizontal ? (
          <BarChart data={data} layout="vertical" margin={{ top: 5, right: 60, bottom: 5, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
            <XAxis type="number" domain={[0, domainMax]} tickFormatter={fmt} tick={{ fontSize: 11 }} />
            <YAxis type="category" dataKey="label" width={140} tick={{ fontSize: 11 }} />
            <Tooltip formatter={fmt} />
            <Bar dataKey="value" radius={[0, 4, 4, 0]}>
              {data.map((_, i) => (
                <Cell key={i} fill={PALETTE[i % PALETTE.length]} />
              ))}
              <LabelList dataKey="value" position="right" formatter={fmt} style={{ fontSize: 11, fill: '#374151' }} />
            </Bar>
          </BarChart>
        ) : (
          <BarChart data={data} margin={{ top: 20, right: 10, bottom: 5, left: -10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
            <XAxis dataKey="label" tick={{ fontSize: 11 }} />
            <YAxis domain={[0, domainMax]} tickFormatter={fmt} tick={{ fontSize: 11 }} />
            <Tooltip formatter={fmt} />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {data.map((_, i) => (
                <Cell key={i} fill={PALETTE[i % PALETTE.length]} />
              ))}
              <LabelList dataKey="value" position="top" formatter={fmt} style={{ fontSize: 11, fill: '#374151' }} />
            </Bar>
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  )
}
