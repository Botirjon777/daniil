'use client'

import { useMemo, useState } from 'react'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import type { DistributionName } from '@/types'
import {
  binomialPMF,
  geometricPMF,
  poissonPMF,
  hypergeometricPMF,
  negBinomialPMF,
  normalPDF,
  gammaPDF,
  betaPDF,
} from '@/lib/distributions'

type ParamDef = { key: string; label: string; min: number; max: number; step: number; default: number }

const CONTINUOUS: DistributionName[] = ['normal', 'gamma', 'beta']

const PARAMS: Record<DistributionName, ParamDef[]> = {
  binomial: [
    { key: 'n', label: 'n', min: 1, max: 40, step: 1, default: 10 },
    { key: 'p', label: 'p', min: 0.01, max: 0.99, step: 0.01, default: 0.5 },
  ],
  geometric: [{ key: 'p', label: 'p', min: 0.05, max: 0.95, step: 0.05, default: 0.3 }],
  poisson: [{ key: 'lambda', label: 'λ', min: 0.5, max: 20, step: 0.5, default: 3 }],
  hypergeometric: [
    { key: 'N', label: 'N', min: 5, max: 50, step: 1, default: 20 },
    { key: 'K', label: 'K', min: 1, max: 25, step: 1, default: 5 },
    { key: 'n', label: 'n', min: 1, max: 20, step: 1, default: 4 },
  ],
  negbinomial: [
    { key: 'r', label: 'r', min: 1, max: 10, step: 1, default: 3 },
    { key: 'p', label: 'p', min: 0.05, max: 0.95, step: 0.05, default: 0.4 },
  ],
  normal: [
    { key: 'mu', label: 'μ', min: -5, max: 5, step: 0.5, default: 0 },
    { key: 'sigma', label: 'σ', min: 0.5, max: 4, step: 0.1, default: 1 },
  ],
  gamma: [
    { key: 'k', label: 'k', min: 0.5, max: 10, step: 0.5, default: 2 },
    { key: 'theta', label: 'θ', min: 0.5, max: 5, step: 0.5, default: 2 },
  ],
  beta: [
    { key: 'a', label: 'α', min: 0.5, max: 8, step: 0.5, default: 2 },
    { key: 'b', label: 'β', min: 0.5, max: 8, step: 0.5, default: 2 },
  ],
}

export default function DistributionChart({
  distribution,
  params: initial,
}: {
  distribution: DistributionName
  params?: Record<string, number>
}) {
  const defs = PARAMS[distribution]
  const [params, setParams] = useState<Record<string, number>>(() => {
    const base: Record<string, number> = {}
    defs.forEach((d) => (base[d.key] = initial?.[d.key] ?? d.default))
    return base
  })

  const continuous = CONTINUOUS.includes(distribution)

  const data = useMemo<{ x: number; pmf?: number; pdf?: number; cdf: number }[]>(() => {
    if (continuous) {
      const ranges: Record<string, [number, number]> = {
        normal: [params.mu - 4 * params.sigma, params.mu + 4 * params.sigma],
        gamma: [0.001, Math.max(8, params.k * params.theta * 3)],
        beta: [0.001, 0.999],
      }
      const [lo, hi] = ranges[distribution]
      const steps = 120
      let cdf = 0
      const dx = (hi - lo) / steps
      const out: { x: number; pdf: number; cdf: number }[] = []
      for (let i = 0; i <= steps; i++) {
        const x = lo + i * dx
        let pdf = 0
        if (distribution === 'normal') pdf = normalPDF(x, params.mu, params.sigma)
        else if (distribution === 'gamma') pdf = gammaPDF(x, params.k, params.theta)
        else pdf = betaPDF(x, params.a, params.b)
        cdf += pdf * dx
        out.push({ x: Number(x.toFixed(2)), pdf, cdf: Math.min(cdf, 1) })
      }
      return out
    }

    // discrete
    let kMax = 20
    if (distribution === 'binomial') kMax = params.n
    if (distribution === 'hypergeometric') kMax = Math.min(params.n, params.K)
    if (distribution === 'poisson') kMax = Math.ceil(params.lambda * 3 + 5)
    if (distribution === 'geometric') kMax = Math.ceil(Math.min(40, 5 / params.p))
    if (distribution === 'negbinomial') kMax = params.r + Math.ceil(3 * params.r / params.p)

    const out: { x: number; pmf: number; cdf: number }[] = []
    let cdf = 0
    const start = distribution === 'geometric' ? 1 : distribution === 'negbinomial' ? params.r : 0
    for (let k = start; k <= kMax; k++) {
      let pmf = 0
      switch (distribution) {
        case 'binomial':
          pmf = binomialPMF(k, params.n, params.p)
          break
        case 'geometric':
          pmf = geometricPMF(k, params.p)
          break
        case 'poisson':
          pmf = poissonPMF(k, params.lambda)
          break
        case 'hypergeometric':
          pmf = hypergeometricPMF(k, params.N, params.K, params.n)
          break
        case 'negbinomial':
          pmf = negBinomialPMF(k, params.r, params.p)
          break
      }
      cdf += pmf
      out.push({ x: k, pmf, cdf })
    }
    return out
  }, [distribution, params, continuous])

  return (
    <div className="rounded-md border border-gray-200 bg-white p-4">
      <div className="mb-3 flex flex-wrap gap-4">
        {defs.map((d) => (
          <label key={d.key} className="flex items-center gap-2 text-sm text-gray-700">
            <span className="w-10 font-mono">
              {d.label} = {params[d.key]}
            </span>
            <input
              type="range"
              min={d.min}
              max={d.max}
              step={d.step}
              value={params[d.key]}
              onChange={(e) =>
                setParams((p) => ({ ...p, [d.key]: Number(e.target.value) }))
              }
              className="w-32 accent-orange-500"
            />
          </label>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <div className="mb-1 text-center text-xs font-semibold uppercase tracking-wide text-gray-500">
            {continuous ? 'PDF' : 'PMF'}
          </div>
          <ResponsiveContainer width="100%" height={220}>
            {continuous ? (
              <LineChart data={data} margin={{ top: 5, right: 10, bottom: 5, left: -10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                <XAxis dataKey="x" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v: any) => Number(v).toFixed(4)} />
                <Line type="monotone" dataKey="pdf" stroke="#f97316" dot={false} strokeWidth={2} />
              </LineChart>
            ) : (
              <BarChart data={data} margin={{ top: 5, right: 10, bottom: 5, left: -10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                <XAxis dataKey="x" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v: any) => Number(v).toFixed(4)} />
                <Bar dataKey="pmf" fill="#fb923c" />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>

        <div>
          <div className="mb-1 text-center text-xs font-semibold uppercase tracking-wide text-gray-500">
            CDF
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={data} margin={{ top: 5, right: 10, bottom: 5, left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
              <XAxis dataKey="x" tick={{ fontSize: 11 }} />
              <YAxis domain={[0, 1]} tick={{ fontSize: 11 }} />
              <Tooltip formatter={(v: any) => Number(v).toFixed(4)} />
              <Line
                type={continuous ? 'monotone' : 'stepAfter'}
                dataKey="cdf"
                stroke="#ea580c"
                dot={false}
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
