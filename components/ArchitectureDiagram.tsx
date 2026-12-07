import type { Architecture, ArchitectureEdge, ArchitectureNode } from '@/data/projects'

interface ArchitectureDiagramProps {
  architecture: Architecture
  /** Accessible name, e.g. "Click architecture" */
  title: string
  /** Node ids and edge ids ("from-to") to emphasize; others are dimmed. */
  highlight?: string[]
  /** CSS color for highlighted strokes. Defaults to the site accent. */
  accent?: string
  showCaption?: boolean
  className?: string
}

const COL_W = 220
const ROW_H = 112
const NODE_W = 176
const NODE_H = 58
const PAD = 16

function nodeBox(node: ArchitectureNode) {
  const x = PAD + node.col * COL_W + (COL_W - NODE_W) / 2
  const y = PAD + node.row * ROW_H
  return { x, y, cx: x + NODE_W / 2, cy: y + NODE_H / 2 }
}

export function edgeId(edge: ArchitectureEdge): string {
  return `${edge.from}-${edge.to}`
}

function edgePath(from: ArchitectureNode, to: ArchitectureNode): string {
  const a = nodeBox(from)
  const b = nodeBox(to)
  if (from.row === to.row) {
    // Same row: connect facing sides.
    const leftToRight = a.cx < b.cx
    const x1 = leftToRight ? a.x + NODE_W : a.x
    const x2 = leftToRight ? b.x : b.x + NODE_W
    return `M ${x1} ${a.cy} L ${x2} ${b.cy}`
  }
  const down = to.row > from.row
  const y1 = down ? a.y + NODE_H : a.y
  const y2 = down ? b.y : b.y + NODE_H
  const mid = (y1 + y2) / 2
  return `M ${a.cx} ${y1} C ${a.cx} ${mid}, ${b.cx} ${mid}, ${b.cx} ${y2}`
}

function edgeLabelPoint(from: ArchitectureNode, to: ArchitectureNode) {
  const a = nodeBox(from)
  const b = nodeBox(to)
  if (from.row === to.row) return { x: (a.cx + b.cx) / 2, y: a.cy - 8 }
  return { x: (a.cx + b.cx) / 2 + 6, y: (a.cy + b.cy) / 2 }
}

/** Plain-language description of the data flow, for screen readers and small screens. */
export function describeFlow(architecture: Architecture): string[] {
  const byId = new Map(architecture.nodes.map((n) => [n.id, n]))
  return architecture.edges.map((edge) => {
    const from = byId.get(edge.from)?.label ?? edge.from
    const to = byId.get(edge.to)?.label ?? edge.to
    return edge.label ? `${from} → ${to} (${edge.label})` : `${from} → ${to}`
  })
}

export function ArchitectureDiagram({
  architecture,
  title,
  highlight,
  accent = 'var(--accent)',
  showCaption = true,
  className,
}: ArchitectureDiagramProps) {
  const byId = new Map(architecture.nodes.map((n) => [n.id, n]))
  const cols = Math.max(...architecture.nodes.map((n) => n.col)) + 1
  const rows = Math.max(...architecture.nodes.map((n) => n.row)) + 1
  const width = PAD * 2 + cols * COL_W
  const height = PAD * 2 + (rows - 1) * ROW_H + NODE_H
  const active = new Set(highlight ?? [])
  const hasHighlight = active.size > 0
  const markerId = `arrow-${title.replace(/[^a-z0-9]/gi, '').toLowerCase()}`
  const flow = describeFlow(architecture)

  return (
    <figure className={className}>
      <svg
        role="img"
        aria-labelledby={`${markerId}-title ${markerId}-desc`}
        viewBox={`0 0 ${width} ${height}`}
        className="hidden h-auto w-full sm:block"
        style={{ ['--diagram-accent' as string]: accent }}
      >
        <title id={`${markerId}-title`}>{title}</title>
        <desc id={`${markerId}-desc`}>{flow.join('. ')}</desc>
        <defs>
          <marker
            id={markerId}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
          </marker>
        </defs>

        {architecture.edges.map((edge) => {
          const from = byId.get(edge.from)
          const to = byId.get(edge.to)
          if (!from || !to) return null
          const id = edgeId(edge)
          const on = active.has(id)
          const dim = hasHighlight && !on
          const label = edge.label ? edgeLabelPoint(from, to) : null
          return (
            <g
              key={id}
              className={`transition-opacity duration-300 ${dim ? 'opacity-25' : 'opacity-100'}`}
              style={{ color: on ? 'var(--diagram-accent)' : 'var(--faint)' }}
            >
              <path
                d={edgePath(from, to)}
                fill="none"
                stroke="currentColor"
                strokeWidth={on ? 2 : 1.25}
                markerEnd={`url(#${markerId})`}
                className={on ? 'diagram-flow' : undefined}
              />
              {label && (
                <text
                  x={label.x}
                  y={label.y}
                  className="fill-current font-mono"
                  fontSize="10.5"
                  letterSpacing="0.06em"
                  textAnchor="start"
                >
                  {edge.label}
                </text>
              )}
            </g>
          )
        })}

        {architecture.nodes.map((node) => {
          const box = nodeBox(node)
          const on = active.has(node.id)
          const dim = hasHighlight && !on
          return (
            <g
              key={node.id}
              className={`transition-opacity duration-300 ${dim ? 'opacity-35' : 'opacity-100'}`}
            >
              <rect
                x={box.x}
                y={box.y}
                width={NODE_W}
                height={NODE_H}
                rx={3}
                fill="var(--surface-elevated)"
                stroke={on ? 'var(--diagram-accent)' : 'var(--border-strong)'}
                strokeWidth={on ? 2 : 1}
              />
              <circle cx={box.x + 12} cy={box.y + 14} r={3} fill="var(--diagram-accent)" />
              <text
                x={box.x + 22}
                y={box.y + 18}
                fill="var(--foreground)"
                fontSize="13"
                fontWeight={600}
                className="font-sans"
              >
                {node.label}
              </text>
              {node.sublabel && (
                <text
                  x={box.x + 12}
                  y={box.y + 40}
                  fill="var(--muted)"
                  fontSize="10.5"
                  letterSpacing="0.04em"
                  className="font-mono"
                >
                  {node.sublabel}
                </text>
              )}
            </g>
          )
        })}
      </svg>

      {/* Small screens get the flow as a list; larger screens keep it for screen readers only. */}
      <ol className="space-y-2 sm:sr-only">
        {flow.map((step) => (
          <li key={step} className="label-mono border-l-2 border-accent pl-3 normal-case text-muted">
            {step}
          </li>
        ))}
      </ol>

      {showCaption && architecture.caption && (
        <figcaption className="mt-4 text-sm leading-relaxed text-muted">{architecture.caption}</figcaption>
      )}
    </figure>
  )
}
