'use client'

import type { InteractiveSpec } from '@/types'
import AsciiGrid from './AsciiGrid'
import TwoWayTable from './TwoWayTable'
import DistributionChart from './DistributionChart'
import InteractiveSimulator from './InteractiveSimulator'
import PythonBlock from './PythonBlock'
import BarsChart from './BarsChart'
import TreeDiagram from './TreeDiagram'
import VennDiagram from './VennDiagram'
import BuffonNeedle from './BuffonNeedle'

export default function InteractiveBlock({ spec }: { spec: InteractiveSpec }) {
  switch (spec.kind) {
    case 'grid':
      return (
        <AsciiGrid
          rows={spec.rows}
          cols={spec.cols}
          marked={spec.marked}
          rowLabels={spec.rowLabels}
          colLabels={spec.colLabels}
        />
      )
    case 'table':
      return <TwoWayTable data={spec.data} />
    case 'distribution':
      return <DistributionChart distribution={spec.distribution} params={spec.params} />
    case 'simulator':
      return <InteractiveSimulator type={spec.type} params={spec.params} />
    case 'python':
      return <PythonBlock code={spec.code} />
    case 'bars':
      return <BarsChart title={spec.title} bars={spec.bars} format={spec.format} />
    case 'tree':
      return <TreeDiagram title={spec.title} root={spec.root} />
    case 'venn':
      return (
        <VennDiagram
          aLabel={spec.aLabel}
          bLabel={spec.bLabel}
          aOnly={spec.aOnly}
          bOnly={spec.bOnly}
          both={spec.both}
          neither={spec.neither}
          asProb={spec.asProb}
        />
      )
    case 'buffon':
      return <BuffonNeedle params={spec.params} />
    default:
      return null
  }
}
