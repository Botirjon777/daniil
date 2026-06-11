'use client'

import { useState } from 'react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from 'recharts'
import { RotateCcw } from 'lucide-react'
import type { SimulatorType } from '@/types'

function mean(a: number[]) {
  return a.reduce((s, x) => s + x, 0) / a.length
}

export default function InteractiveSimulator({
  type,
  params,
}: {
  type: SimulatorType
  params?: Record<string, number>
}) {
  const p = params?.p ?? 0.5
  const [n, setN] = useState(params?.n ?? 200)
  const [R, setR] = useState(params?.R ?? 300)
  const [run, setRun] = useState(0)

  // --- LLN / coin: running relative frequency of heads ---
  if (type === 'coin' || type === 'lln') {
    const data: { t: number; freq: number }[] = []
    let heads = 0
    for (let i = 1; i <= n; i++) {
      if (Math.random() < p) heads++
      if (i % Math.max(1, Math.floor(n / 200)) === 0 || i === n)
        data.push({ t: i, freq: heads / i })
    }
    return (
      <SimShell
        title="Law of Large Numbers — coin"
        controls={
          <Slider label="flips" value={n} min={10} max={10000} step={10} onChange={setN} />
        }
        onRun={() => setRun((r) => r + 1)}
        runKey={run}
      >
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={data} margin={{ top: 5, right: 10, bottom: 5, left: -10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
            <XAxis dataKey="t" tick={{ fontSize: 11 }} />
            <YAxis domain={[0, 1]} tick={{ fontSize: 11 }} />
            <Tooltip formatter={(v: any) => Number(v).toFixed(3)} />
            <ReferenceLine y={p} stroke="#ef4444" strokeDasharray="4 4" label={`p=${p}`} />
            <Line type="monotone" dataKey="freq" stroke="#6366f1" dot={false} strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
        <p className="mt-1 text-center text-xs text-gray-500">
          Relative frequency of heads converges to p = {p} as the number of flips grows.
        </p>
      </SimShell>
    )
  }

  // --- die: empirical vs theoretical 1/6 ---
  if (type === 'die') {
    const counts = [0, 0, 0, 0, 0, 0]
    for (let i = 0; i < n; i++) counts[Math.floor(Math.random() * 6)]++
    const data = counts.map((c, i) => ({
      face: i + 1,
      empirical: c / n,
      theoretical: 1 / 6,
    }))
    return (
      <SimShell
        title="Die rolls — empirical vs theoretical"
        controls={<Slider label="rolls" value={n} min={6} max={10000} step={10} onChange={setN} />}
        onRun={() => setRun((r) => r + 1)}
        runKey={run}
      >
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={data} margin={{ top: 5, right: 10, bottom: 5, left: -10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
            <XAxis dataKey="face" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip formatter={(v: any) => Number(v).toFixed(3)} />
            <ReferenceLine y={1 / 6} stroke="#ef4444" strokeDasharray="4 4" />
            <Bar dataKey="empirical" fill="#14b8a6" />
          </BarChart>
        </ResponsiveContainer>
      </SimShell>
    )
  }

  // --- proportion / clt / confidence: sampling-based histograms ---
  if (type === 'proportion' || type === 'clt') {
    const stats: number[] = []
    for (let r = 0; r < R; r++) {
      const sample: number[] = []
      for (let i = 0; i < n; i++) {
        if (type === 'proportion') sample.push(Math.random() < p ? 1 : 0)
        else sample.push(-Math.log(1 - Math.random())) // exponential(1), non-normal source
      }
      stats.push(mean(sample))
    }
    const lo = Math.min(...stats)
    const hi = Math.max(...stats)
    const bins = 24
    const width = (hi - lo) / bins || 1
    const hist = Array.from({ length: bins }, (_, b) => ({
      x: Number((lo + (b + 0.5) * width).toFixed(3)),
      count: 0,
    }))
    stats.forEach((s) => {
      let b = Math.floor((s - lo) / width)
      if (b >= bins) b = bins - 1
      if (b < 0) b = 0
      hist[b].count++
    })
    return (
      <SimShell
        title={
          type === 'proportion'
            ? 'Sampling distribution of p̂'
            : 'Central Limit Theorem — sample means of Exp(1)'
        }
        controls={
          <>
            <Slider label="n (sample size)" value={n} min={2} max={500} step={1} onChange={setN} />
            <Slider label="R (samples)" value={R} min={50} max={2000} step={50} onChange={setR} />
          </>
        }
        onRun={() => setRun((r) => r + 1)}
        runKey={run}
      >
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={hist} margin={{ top: 5, right: 10, bottom: 5, left: -10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
            <XAxis dataKey="x" tick={{ fontSize: 10 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Bar dataKey="count" fill="#6366f1" />
          </BarChart>
        </ResponsiveContainer>
        <p className="mt-1 text-center text-xs text-gray-500">
          Mean of estimates ≈ {mean(stats).toFixed(3)}. Larger n → narrower (smaller spread);
          the shape approaches a normal curve.
        </p>
      </SimShell>
    )
  }

  // --- confidence: many 95% CIs for a proportion ---
  if (type === 'confidence') {
    const intervals: { idx: number; lo: number; hi: number; phat: number; covers: boolean }[] = []
    const K = 40
    for (let k = 0; k < K; k++) {
      let s = 0
      for (let i = 0; i < n; i++) if (Math.random() < p) s++
      const phat = s / n
      const se = Math.sqrt((phat * (1 - phat)) / n)
      const lo = phat - 1.96 * se
      const hi = phat + 1.96 * se
      intervals.push({ idx: k, lo, hi, phat, covers: lo <= p && p <= hi })
    }
    const coverage = intervals.filter((i) => i.covers).length / K
    return (
      <SimShell
        title="95% confidence intervals for a proportion"
        controls={<Slider label="n (sample size)" value={n} min={10} max={1000} step={10} onChange={setN} />}
        onRun={() => setRun((r) => r + 1)}
        runKey={run}
      >
        <div className="space-y-0.5">
          {intervals.map((iv) => (
            <div key={iv.idx} className="flex items-center gap-2">
              <div className="relative h-2 flex-1 rounded bg-gray-100">
                <div
                  className={`absolute h-2 rounded ${iv.covers ? 'bg-indigo-400' : 'bg-red-500'}`}
                  style={{ left: `${iv.lo * 100}%`, width: `${(iv.hi - iv.lo) * 100}%` }}
                />
                <div
                  className="absolute h-2 w-0.5 bg-gray-800"
                  style={{ left: `${p * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-2 text-center text-xs text-gray-500">
          Empirical coverage ≈ {(coverage * 100).toFixed(0)}% (target 95%). The vertical line is the
          true p = {p}; red intervals miss it.
        </p>
      </SimShell>
    )
  }

  return null
}

function SimShell({
  title,
  controls,
  children,
  onRun,
}: {
  title: string
  controls: React.ReactNode
  children: React.ReactNode
  onRun: () => void
  runKey: number
}) {
  return (
    <div className="rounded-md border border-gray-200 bg-white p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm font-semibold text-gray-700">{title}</span>
        <button
          onClick={onRun}
          className="flex items-center gap-1.5 rounded bg-gray-800 px-3 py-1.5 text-xs font-medium text-white hover:bg-gray-700"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Re-run
        </button>
      </div>
      <div className="mb-3 flex flex-wrap gap-4">{controls}</div>
      {children}
    </div>
  )
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (v: number) => void
}) {
  return (
    <label className="flex items-center gap-2 text-sm text-gray-700">
      <span className="whitespace-nowrap font-mono text-xs">
        {label}: {value}
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-36 accent-indigo-500"
      />
    </label>
  )
}
