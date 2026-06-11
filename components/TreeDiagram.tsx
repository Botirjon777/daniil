'use client'

import type { TreeNode } from '@/types'

type Positioned = {
  node: TreeNode
  depth: number
  x: number
  y: number
  parent?: Positioned
}

const X_GAP = 150
const Y_GAP = 46
const PAD_X = 20
const PAD_Y = 24

export default function TreeDiagram({ title, root }: { title?: string; root: TreeNode }) {
  // 1. Lay out leaves top-to-bottom, internal nodes centered on their children.
  let leafCursor = 0
  let maxDepth = 0
  const placed: Positioned[] = []

  function layout(node: TreeNode, depth: number, parent?: Positioned): Positioned {
    maxDepth = Math.max(maxDepth, depth)
    const self: Positioned = { node, depth, x: 0, y: 0, parent }
    placed.push(self)
    if (!node.children || node.children.length === 0) {
      self.y = leafCursor * Y_GAP + PAD_Y
      leafCursor++
    } else {
      const kids = node.children.map((c) => layout(c, depth + 1, self))
      self.y = (kids[0].y + kids[kids.length - 1].y) / 2
    }
    self.x = depth * X_GAP + PAD_X
    return self
  }
  layout(root, 0)

  const width = maxDepth * X_GAP + PAD_X + 130
  const height = leafCursor * Y_GAP + PAD_Y

  return (
    <div className="rounded-md border border-gray-200 bg-white p-4">
      {title && <div className="mb-2 text-sm font-semibold text-gray-700">{title}</div>}
      <div className="overflow-x-auto">
        <svg width={width} height={height} className="font-sans">
          {/* edges */}
          {placed.map((p, i) =>
            p.parent ? (
              <g key={`e${i}`}>
                <line
                  x1={p.parent.x + 14}
                  y1={p.parent.y}
                  x2={p.x - 6}
                  y2={p.y}
                  stroke="#cbd5e1"
                  strokeWidth={1.5}
                />
                {p.node.p && (
                  <text
                    x={(p.parent.x + p.x) / 2}
                    y={(p.parent.y + p.y) / 2 - 4}
                    textAnchor="middle"
                    className="fill-indigo-600"
                    style={{ fontSize: 11, fontWeight: 600 }}
                  >
                    {p.node.p}
                  </text>
                )}
              </g>
            ) : null
          )}
          {/* nodes */}
          {placed.map((p, i) => {
            const isLeaf = !p.node.children || p.node.children.length === 0
            return (
              <g key={`n${i}`}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={6}
                  className={isLeaf ? 'fill-indigo-500' : 'fill-gray-400'}
                />
                <text
                  x={p.x + 12}
                  y={p.y + 4}
                  className="fill-gray-800"
                  style={{ fontSize: 12 }}
                >
                  {p.node.label}
                </text>
                {p.node.leaf && (
                  <text
                    x={p.x + 12}
                    y={p.y + 17}
                    className="fill-gray-400"
                    style={{ fontSize: 10 }}
                  >
                    {p.node.leaf}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
      </div>
    </div>
  )
}
