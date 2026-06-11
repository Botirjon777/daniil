'use client'

export default function VennDiagram({
  aLabel,
  bLabel,
  aOnly,
  bOnly,
  both,
  neither,
  asProb,
}: {
  aLabel: string
  bLabel: string
  aOnly: number
  bOnly: number
  both: number
  neither?: number
  asProb?: boolean
}) {
  const fmt = (v: number) => (asProb ? v.toFixed(3).replace(/\.?0+$/, '') : v.toLocaleString())

  return (
    <div className="rounded-md border border-gray-200 bg-white p-4">
      <svg viewBox="0 0 320 200" className="mx-auto w-full max-w-md">
        {neither !== undefined && (
          <>
            <rect x="2" y="2" width="316" height="196" fill="#f8fafc" stroke="#e2e8f0" rx="6" />
            <text x="300" y="190" textAnchor="end" className="fill-gray-400" style={{ fontSize: 10 }}>
              outside: {fmt(neither)}
            </text>
          </>
        )}
        {/* Circle A */}
        <circle cx="125" cy="95" r="78" fill="#3b82f6" fillOpacity="0.22" stroke="#3b82f6" strokeWidth="1.5" />
        {/* Circle B */}
        <circle cx="195" cy="95" r="78" fill="#ef4444" fillOpacity="0.22" stroke="#ef4444" strokeWidth="1.5" />

        {/* labels */}
        <text x="70" y="28" textAnchor="middle" className="fill-blue-700" style={{ fontSize: 13, fontWeight: 700 }}>
          {aLabel}
        </text>
        <text x="250" y="28" textAnchor="middle" className="fill-red-700" style={{ fontSize: 13, fontWeight: 700 }}>
          {bLabel}
        </text>

        {/* region values */}
        <text x="90" y="100" textAnchor="middle" className="fill-gray-800" style={{ fontSize: 15, fontWeight: 600 }}>
          {fmt(aOnly)}
        </text>
        <text x="160" y="100" textAnchor="middle" className="fill-gray-900" style={{ fontSize: 15, fontWeight: 700 }}>
          {fmt(both)}
        </text>
        <text x="230" y="100" textAnchor="middle" className="fill-gray-800" style={{ fontSize: 15, fontWeight: 600 }}>
          {fmt(bOnly)}
        </text>

        <text x="90" y="118" textAnchor="middle" className="fill-gray-400" style={{ fontSize: 9 }}>
          only {aLabel}
        </text>
        <text x="160" y="118" textAnchor="middle" className="fill-gray-500" style={{ fontSize: 9 }}>
          both
        </text>
        <text x="230" y="118" textAnchor="middle" className="fill-gray-400" style={{ fontSize: 9 }}>
          only {bLabel}
        </text>
      </svg>
    </div>
  )
}
