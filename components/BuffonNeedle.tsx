'use client'

import { useMemo, useState } from 'react'
import { RotateCcw } from 'lucide-react'

const W = 360
const H = 220
const D_PX = 44 // pixel spacing between lines

export default function BuffonNeedle({ params }: { params?: { L: number; d: number } }) {
  const dReal = params?.d ?? 1
  const [ratio, setRatio] = useState((params?.L ?? 0.8) / dReal) // L/d in (0,1]
  const [count, setCount] = useState(300)
  const [seed, setSeed] = useState(0)

  const Lpx = D_PX * Math.min(1, ratio)

  const needles = useMemo(() => {
    void seed // re-roll trigger
    const out: { x1: number; y1: number; x2: number; y2: number; cross: boolean }[] = []
    for (let i = 0; i < count; i++) {
      const cx = 10 + Math.random() * (W - 20)
      const cy = Math.random() * H
      const theta = Math.random() * Math.PI
      const dx = (Lpx / 2) * Math.cos(theta)
      const dy = (Lpx / 2) * Math.sin(theta)
      const y1 = cy - dy
      const y2 = cy + dy
      const cross = Math.floor(y1 / D_PX) !== Math.floor(y2 / D_PX)
      out.push({ x1: cx - dx, y1, x2: cx + dx, y2, cross })
    }
    return out
  }, [count, Lpx, seed])

  const crossings = needles.filter((n) => n.cross).length
  const empirical = crossings / count
  const theoretical = (2 * ratio) / Math.PI // 2L/(πd) with L/d = ratio
  const piEstimate = crossings > 0 ? (2 * ratio * count) / crossings : NaN

  const nLines = Math.ceil(H / D_PX)

  return (
    <div className="rounded-md border border-gray-200 bg-white p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm font-semibold text-gray-700">Buffon&apos;s Needle — Monte Carlo</span>
        <button
          onClick={() => setSeed((s) => s + 1)}
          className="flex items-center gap-1.5 rounded bg-gray-800 px-3 py-1.5 text-xs font-medium text-white hover:bg-gray-700"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Drop again
        </button>
      </div>

      <div className="mb-3 flex flex-wrap gap-4">
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <span className="font-mono text-xs">needles: {count}</span>
          <input
            type="range"
            min={50}
            max={1000}
            step={50}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-32 accent-blue-500"
          />
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <span className="font-mono text-xs">L/d: {ratio.toFixed(2)}</span>
          <input
            type="range"
            min={0.1}
            max={1}
            step={0.05}
            value={ratio}
            onChange={(e) => setRatio(Number(e.target.value))}
            className="w-32 accent-blue-500"
          />
        </label>
      </div>

      <div className="grid items-center gap-4 sm:grid-cols-[auto_1fr]">
        <svg width={W} height={H} className="rounded border border-gray-100 bg-gray-50">
          {Array.from({ length: nLines + 1 }).map((_, i) => (
            <line key={i} x1={0} y1={i * D_PX} x2={W} y2={i * D_PX} stroke="#cbd5e1" strokeWidth={1} />
          ))}
          {needles.map((n, i) => (
            <line
              key={i}
              x1={n.x1}
              y1={n.y1}
              x2={n.x2}
              y2={n.y2}
              stroke={n.cross ? '#ef4444' : '#3b82f6'}
              strokeWidth={1.4}
              strokeOpacity={0.8}
            />
          ))}
        </svg>

        <div className="space-y-1 text-sm text-gray-700">
          <div>
            <span className="text-gray-500">Crossings (red):</span>{' '}
            <span className="font-semibold">{crossings}</span> / {count}
          </div>
          <div>
            <span className="text-gray-500">Empirical P:</span>{' '}
            <span className="font-semibold">{empirical.toFixed(3)}</span>
          </div>
          <div>
            <span className="text-gray-500">Theoretical 2L/(πd):</span>{' '}
            <span className="font-semibold">{theoretical.toFixed(3)}</span>
          </div>
          <div className="pt-1">
            <span className="text-gray-500">π estimate = 2L·N/(d·C):</span>{' '}
            <span className="font-semibold text-blue-700">{isNaN(piEstimate) ? '—' : piEstimate.toFixed(4)}</span>
          </div>
          <p className="pt-1 text-xs text-gray-400">
            Each needle crosses a line (red) when its half-projection onto the vertical exceeds the
            distance to the nearest line. The crossing rate converges to 2L/(πd).
          </p>
        </div>
      </div>
    </div>
  )
}
