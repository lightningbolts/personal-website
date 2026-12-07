'use client'

import { useRef, useState } from 'react'

// Illustrative model of the tri-factor handshake. The thresholds here are made up
// to show how the signals behave; they are not Click's production values.

const W = 640
const H = 320
const WALL_X = 360
const METRES_PER_PX = 0.04

interface Point {
  x: number
  y: number
}

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v))
}

function signals(a: Point, b: Point, wall: boolean) {
  const d = Math.hypot(a.x - b.x, a.y - b.y) * METRES_PER_PX
  const crossesWall = wall && (a.x < WALL_X) !== (b.x < WALL_X)
  // Bluetooth: strong up to ~10 m, walls barely matter.
  const ble = clamp(1 - d / 14, 0, 1) * (crossesWall ? 0.85 : 1)
  // Ultrasonic: short range, blocked by the wall.
  const ultra = crossesWall ? 0.05 : clamp(1 - d / 9, 0, 1)
  // GPS: can't tell rooms apart indoors, so it tops out below full confidence.
  const gps = clamp(0.75 - d / 60, 0, 0.75)
  const verified = ble > 0.4 && ultra > 0.4 && gps > 0.4
  return { d, ble, ultra, gps, verified, crossesWall }
}

function Meter({ label, value, note }: { label: string; value: number; note: string }) {
  return (
    <div>
      <div className="label-mono flex justify-between text-muted">
        <span>{label}</span>
        <span>{Math.round(value * 100)}%</span>
      </div>
      <div className="mt-1 h-2 bg-border" role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value * 100)}>
        <div className="h-2 bg-moss transition-[width] duration-200" style={{ width: `${value * 100}%` }} />
      </div>
      <p className="mt-1 text-xs text-faint">{note}</p>
    </div>
  )
}

export function HandshakeDemo() {
  const [phones, setPhones] = useState<[Point, Point]>([
    { x: 200, y: 170 },
    { x: 290, y: 140 },
  ])
  const [wall, setWall] = useState(true)
  const dragging = useRef<number | null>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const s = signals(phones[0], phones[1], wall)

  function move(index: number, p: Point) {
    setPhones((prev) => {
      const next: [Point, Point] = [{ ...prev[0] }, { ...prev[1] }]
      next[index] = { x: clamp(p.x, 20, W - 20), y: clamp(p.y, 20, H - 20) }
      return next
    })
  }

  function toSvg(e: React.PointerEvent) {
    const rect = svgRef.current!.getBoundingClientRect()
    return { x: ((e.clientX - rect.left) / rect.width) * W, y: ((e.clientY - rect.top) / rect.height) * H }
  }

  function onKey(index: number, e: React.KeyboardEvent) {
    const step = e.shiftKey ? 40 : 12
    const p = phones[index]
    const delta: Record<string, Point> = {
      ArrowLeft: { x: -step, y: 0 },
      ArrowRight: { x: step, y: 0 },
      ArrowUp: { x: 0, y: -step },
      ArrowDown: { x: 0, y: step },
    }
    if (delta[e.key]) {
      e.preventDefault()
      move(index, { x: p.x + delta[e.key].x, y: p.y + delta[e.key].y })
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-5">
      <div className="md:col-span-3">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          className="w-full touch-none select-none border border-border bg-background"
          onPointerMove={(e) => dragging.current !== null && move(dragging.current, toSvg(e))}
          onPointerUp={() => (dragging.current = null)}
          onPointerLeave={() => (dragging.current = null)}
          aria-label="Floor plan with two phones. Drag them, or focus one and use the arrow keys."
          role="group"
        >
          {/* floor plan */}
          <rect x="10" y="10" width={W - 20} height={H - 20} fill="none" stroke="var(--border-strong)" strokeWidth="2" />
          <text x="24" y="34" className="font-mono" fontSize="11" fill="var(--faint)">ROOM A</text>
          <text x={WALL_X + 14} y="34" className="font-mono" fontSize="11" fill="var(--faint)">ROOM B</text>
          {wall ? (
            <line x1={WALL_X} y1="10" x2={WALL_X} y2={H - 10} stroke="var(--foreground)" strokeWidth="5" />
          ) : (
            <line x1={WALL_X} y1="10" x2={WALL_X} y2={H - 10} stroke="var(--border)" strokeWidth="1" strokeDasharray="4 6" />
          )}
          <line
            x1={phones[0].x}
            y1={phones[0].y}
            x2={phones[1].x}
            y2={phones[1].y}
            stroke={s.verified ? 'var(--accent-moss)' : 'var(--accent-ember)'}
            strokeDasharray="5 5"
          />
          {phones.map((p, i) => (
            <g
              key={i}
              tabIndex={0}
              role="button"
              aria-label={`Phone ${i + 1}`}
              className="cursor-grab outline-none focus-visible:[&>rect]:stroke-[3px]"
              onPointerDown={(e) => {
                dragging.current = i
                ;(e.target as Element).setPointerCapture?.(e.pointerId)
              }}
              onKeyDown={(e) => onKey(i, e)}
            >
              <rect x={p.x - 13} y={p.y - 22} width="26" height="44" rx="5" fill="var(--surface-elevated)" stroke="var(--accent-moss)" strokeWidth="2" />
              <text x={p.x} y={p.y + 5} textAnchor="middle" className="font-mono" fontSize="12" fill="var(--foreground)">
                {i + 1}
              </text>
            </g>
          ))}
        </svg>
        <label className="label-mono mt-3 flex items-center gap-2 text-muted">
          <input type="checkbox" checked={wall} onChange={(e) => setWall(e.target.checked)} className="accent-[var(--accent)]" />
          Wall between rooms
        </label>
      </div>

      <div className="space-y-4 md:col-span-2">
        <p className="label-mono text-muted">Distance {s.d.toFixed(1)} m</p>
        <Meter label="Bluetooth LE" value={s.ble} note="Passes through walls" />
        <Meter label="Ultrasonic" value={s.ultra} note={s.crossesWall ? 'Blocked by the wall' : 'Short range, same room only'} />
        <Meter label="GPS" value={s.gps} note="Can’t tell rooms apart indoors" />
        <p
          className="label-mono border px-3 py-2"
          aria-live="polite"
          style={{ borderColor: s.verified ? 'var(--accent-moss)' : 'var(--accent-ember)', color: s.verified ? 'var(--accent-moss)' : 'var(--accent-ember)' }}
        >
          {s.verified ? '✓ Same room: connection opens' : '✕ Not verified'}
        </p>
        <p className="text-xs text-faint">Illustrative model. The thresholds are made up to show how the signals behave, not Click’s real values.</p>
      </div>
    </div>
  )
}
