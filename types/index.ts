export type SolutionStep = {
  label: string // e.g. "Step 1", "Key Idea", "Formula"
  content?: string // explanation in plain text
  math?: string // optional KaTeX string (display block)
  interactive?: InteractiveSpec // optional inline grid/chart/table for this step
}

export type Problem = {
  id: string // e.g. "1-1", "1-2a"
  title: string // e.g. "Task 1 — Coin Tossing"
  statement: string // full problem text
  subproblems?: string[] // lettered sub-questions if any
  solution: SolutionStep[]
  finalAnswer?: string // KaTeX string for the boxed answer
  note?: string // extra tip for verbal explanation
  interactive?: InteractiveSpec
}

export type InteractiveSpec =
  | { kind: 'simulator'; type: SimulatorType; params?: Record<string, number> }
  | { kind: 'distribution'; distribution: DistributionName; params?: Record<string, number> }
  | { kind: 'grid'; rows: number; cols: number; marked: [number, number][]; rowLabels: string[]; colLabels: string[] }
  | { kind: 'table'; data: TwoWayData }
  | { kind: 'python'; code: string }
  | { kind: 'bars'; title?: string; format?: 'percent' | 'fraction' | 'int'; bars: BarItem[] }
  | { kind: 'tree'; title?: string; root: TreeNode }
  | { kind: 'venn'; aLabel: string; bLabel: string; aOnly: number; bOnly: number; both: number; neither?: number; asProb?: boolean }
  | { kind: 'buffon'; params?: { L: number; d: number } }

export type BarItem = { label: string; value: number; note?: string }

// A probability-tree node. `p` is an edge label (e.g. "1/2") for the edge leading INTO this node.
export type TreeNode = { label: string; p?: string; leaf?: string; children?: TreeNode[] }

export type SimulatorType = 'coin' | 'die' | 'proportion' | 'clt' | 'confidence' | 'lln'

export type DistributionName =
  | 'binomial'
  | 'geometric'
  | 'poisson'
  | 'hypergeometric'
  | 'negbinomial'
  | 'normal'
  | 'gamma'
  | 'beta'

export type TwoWayData = {
  rowLabel: string
  colLabel: string
  rowCategories: string[]
  colCategories: string[]
  // counts[r][c]
  counts: number[][]
}

export type Section = {
  id: number
  title: string
  subtitle: string
  color: SectionColor
  problems: Problem[]
}

export type SectionColor =
  | 'blue'
  | 'purple'
  | 'green'
  | 'amber'
  | 'orange'
  | 'red'
  | 'teal'
  | 'indigo'
