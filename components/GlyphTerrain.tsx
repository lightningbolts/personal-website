'use client'

import { useEffect, useRef } from 'react'
import { useMotionPreference } from '@/components/MotionPreference'
import { fbm, hash2, noise } from '@/lib/noise'

// Hero backdrop: an imagined stretch of the Cascades drawn as a hypsometric glyph map.
// Elevation picks the zone (lake, shore, wildflower meadow, conifer forest, rock, snow),
// each with its own tint and glyphs; contour lines run through it, the lake ripples,
// cloud shadows drift over, and an ember trail marches from the trailhead to the summit.
// Hovering shows a survey lens with coordinates and elevation. Decorative (aria-hidden);
// one static frame is drawn when motion is off.

const FONT_SIZE = 13
const LINE = 15
const FPS = 24
const LAT = [47.95, 47.35] // top → bottom
const LON = [-122.2, -121.1] // left → right
const ELEV = [30, 2780] // metres

enum Zone {
  Deep,
  Shallow,
  Shore,
  Meadow,
  Forest,
  Rock,
  Snow,
}

interface Palette {
  tint: Record<Zone, [string, number]>
  glyph: Record<Zone, string>
  forest: string[]
  flowers: string[]
  rockLit: string
  rockShade: string
  contour: string
  trail: string
  label: string
  labelBg: string
  cloud: string
}

const LIGHT: Palette = {
  tint: {
    [Zone.Deep]: ['#2b6674', 0.34],
    [Zone.Shallow]: ['#5d97a6', 0.24],
    [Zone.Shore]: ['#c9b98c', 0.3],
    [Zone.Meadow]: ['#a6bd86', 0.26],
    [Zone.Forest]: ['#3f6a3a', 0.3],
    [Zone.Rock]: ['#8f8a7e', 0.26],
    [Zone.Snow]: ['#ffffff', 0.6],
  },
  glyph: {
    [Zone.Deep]: '#1f5562',
    [Zone.Shallow]: '#367989',
    [Zone.Shore]: '#8a7a50',
    [Zone.Meadow]: '#5f7f47',
    [Zone.Forest]: '#2f4a2b',
    [Zone.Rock]: '#5b5850',
    [Zone.Snow]: '#7f949c',
  },
  forest: ['#24401f', '#335a2d', '#4a7440'],
  flowers: ['#b0452a', '#7b4fa0', '#c9672e', '#4b55a0', '#c43d6b'],
  rockLit: '#7d786d',
  rockShade: '#45423b',
  contour: 'rgba(30,31,26,0.32)',
  trail: '#c2441c',
  label: '#1e1f1a',
  labelBg: 'rgba(244,241,234,0.92)',
  cloud: 'rgba(30,40,35,0.10)',
}

const DARK: Palette = {
  tint: {
    [Zone.Deep]: ['#2e7d8f', 0.3],
    [Zone.Shallow]: ['#3f8f9f', 0.2],
    [Zone.Shore]: ['#6b6146', 0.28],
    [Zone.Meadow]: ['#4c6a3e', 0.3],
    [Zone.Forest]: ['#2a4a26', 0.42],
    [Zone.Rock]: ['#4d4a43', 0.36],
    [Zone.Snow]: ['#e8eef0', 0.3],
  },
  glyph: {
    [Zone.Deep]: '#7cc3d1',
    [Zone.Shallow]: '#5fa9b8',
    [Zone.Shore]: '#b3a37a',
    [Zone.Meadow]: '#8fb07a',
    [Zone.Forest]: '#7fae69',
    [Zone.Rock]: '#a29e94',
    [Zone.Snow]: '#f2f6f7',
  },
  forest: ['#5f8f4c', '#83b56c', '#a3cf8e'],
  flowers: ['#ee9064', '#b48be0', '#f2b36d', '#9aa6e0', '#f07fa6'],
  rockLit: '#bdb8ad',
  rockShade: '#76726a',
  contour: 'rgba(228,230,220,0.22)',
  trail: '#ee9064',
  label: '#e6e8de',
  labelBg: 'rgba(15,20,17,0.88)',
  cloud: 'rgba(0,0,0,0.22)',
}

interface Cell {
  zone: Zone
  char: string
  color: string
}

interface MapData {
  cols: number
  rows: number
  cw: number
  h: Float32Array
  cells: Cell[]
  water: number[]
  trail: number[]
  summit: number
  start: number
}

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

function zoneFor(h: number): Zone {
  if (h < 0.22) return Zone.Deep
  if (h < 0.3) return Zone.Shallow
  if (h < 0.33) return Zone.Shore
  if (h < 0.46) return Zone.Meadow
  if (h < 0.67) return Zone.Forest
  if (h < 0.88) return Zone.Rock
  return Zone.Snow
}

function pick<T>(list: T[], r: number): T {
  return list[Math.min(list.length - 1, Math.floor(r * list.length))]
}

// Cheapest path from trailhead to summit, where climbing steeply costs more (so the
// trail switchbacks instead of going straight up).
function findTrail(h: Float32Array, cols: number, rows: number, start: number, goal: number): number[] {
  const n = cols * rows
  const dist = new Float32Array(n).fill(Infinity)
  const prev = new Int32Array(n).fill(-1)
  const heap: [number, number][] = []
  const push = (d: number, i: number) => {
    heap.push([d, i])
    let k = heap.length - 1
    while (k > 0) {
      const p = (k - 1) >> 1
      if (heap[p][0] <= heap[k][0]) break
      ;[heap[p], heap[k]] = [heap[k], heap[p]]
      k = p
    }
  }
  const pop = () => {
    const top = heap[0]
    const last = heap.pop()!
    if (heap.length > 0) {
      heap[0] = last
      let k = 0
      for (;;) {
        const l = 2 * k + 1
        const r = l + 1
        let m = k
        if (l < heap.length && heap[l][0] < heap[m][0]) m = l
        if (r < heap.length && heap[r][0] < heap[m][0]) m = r
        if (m === k) break
        ;[heap[m], heap[k]] = [heap[k], heap[m]]
        k = m
      }
    }
    return top
  }
  dist[start] = 0
  push(0, start)
  while (heap.length) {
    const [d, i] = pop()
    if (i === goal) break
    if (d > dist[i]) continue
    const x = i % cols
    const y = (i / cols) | 0
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue
        const nx = x + dx
        const ny = y + dy
        if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue
        const j = ny * cols + nx
        if (h[j] < 0.3) continue // no swimming
        const step = dx && dy ? 1.414 : 1
        const climb = Math.abs(h[j] - h[i]) * 70
        const nd = d + step + climb * climb
        if (nd < dist[j]) {
          dist[j] = nd
          prev[j] = i
          push(nd, j)
        }
      }
    }
  }
  if (prev[goal] === -1) return []
  const path: number[] = []
  for (let i = goal; i !== -1; i = prev[i]) path.push(i)
  return path.reverse()
}

function buildMap(width: number, height: number, cw: number, palette: Palette): MapData {
  const cols = Math.ceil(width / cw) + 1
  const rows = Math.ceil(height / LINE) + 1
  const aspect = (cols * cw) / (rows * LINE)
  const h = new Float32Array(cols * rows)
  let min = Infinity
  let max = -Infinity
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const u = i / (cols - 1)
      const v = j / (rows - 1)
      const x = u * 2.6 * aspect
      const y = v * 2.6
      const base = fbm(x + 2.7, y + 8.1)
      const ridge = 1 - Math.abs(noise(x * 1.6 + 11, y * 1.6 + 4) * 2 - 1)
      const east = smoothstep(0.28, 0.95, u)
      const north = 1 - v * 0.3
      const value = base * 0.6 + east * 0.42 * north + ridge * ridge * 0.34 * east
      h[j * cols + i] = value
      if (value < min) min = value
      if (value > max) max = value
    }
  }
  for (let k = 0; k < h.length; k++) h[k] = (h[k] - min) / (max - min || 1)

  // Trailhead: low, dry ground in the lower middle. Summit: the highest point clear of
  // the nav bar and the telemetry strip.
  let start = -1
  let summit = -1
  let startScore = Infinity
  let summitH = -1
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const u = i / (cols - 1)
      const v = j / (rows - 1)
      const k = j * cols + i
      if (u > 0.5 && u < 0.72 && v > 0.62 && v < 0.88 && h[k] >= 0.34) {
        const score = h[k] + Math.abs(u - 0.6) * 0.3
        if (score < startScore) {
          startScore = score
          start = k
        }
      }
      if (u > 0.62 && u < 0.92 && v > 0.16 && v < 0.62 && h[k] > summitH) {
        summitH = h[k]
        summit = k
      }
    }
  }
  const trail = start >= 0 && summit >= 0 ? findTrail(h, cols, rows, start, summit) : []
  const onTrail = new Set(trail)

  const cells: Cell[] = new Array(cols * rows)
  const water: number[] = []
  const levelOf = (k: number) => Math.floor(h[k] * 18)
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const k = j * cols + i
      const zone = zoneFor(h[k])
      const r = hash2(i, j)
      let char = ' '
      let color = palette.glyph[zone]
      if (zone === Zone.Deep || zone === Zone.Shallow) {
        water.push(k)
      } else if (onTrail.has(k)) {
        char = ' '
      } else {
        const right = i + 1 < cols ? levelOf(k + 1) : levelOf(k)
        const below = j + 1 < rows ? levelOf(k + cols) : levelOf(k)
        const isContour = levelOf(k) !== right || levelOf(k) !== below
        if (isContour && zone !== Zone.Shore) {
          char = levelOf(k) % 4 === 0 ? '•' : '·'
          color = palette.contour
        } else if (zone === Zone.Shore) {
          char = r < 0.5 ? '.' : ':'
        } else if (zone === Zone.Meadow) {
          if (r < 0.07) {
            char = '*'
            color = pick(palette.flowers, hash2(j, i))
          } else {
            char = pick([',', "'", '`', '"', '.', ' '], r)
          }
        } else if (zone === Zone.Forest) {
          const density = noise(i * 0.18 + 40, j * 0.3 + 12)
          char = r < 0.25 + density * 0.7 ? pick(['^', 'A', 'Λ', '^', 'ʌ'], hash2(j + 3, i)) : pick(['.', ',', ' '], r)
          color = pick(palette.forest, hash2(i + 7, j))
        } else if (zone === Zone.Rock) {
          const dx = (i + 1 < cols ? h[k + 1] : h[k]) - (i > 0 ? h[k - 1] : h[k])
          const dy = (j + 1 < rows ? h[k + cols] : h[k]) - (j > 0 ? h[k - cols] : h[k])
          const lit = -dx - dy > 0
          char = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? '/' : '\\') : r < 0.5 ? '^' : '-'
          if (r < 0.12) char = '#'
          color = lit ? palette.rockLit : palette.rockShade
        } else {
          char = pick(['*', '^', '+', '.', ' '], r)
        }
      }
      cells[k] = { zone, char, color }
    }
  }
  return { cols, rows, cw, h, cells, water, trail, summit, start }
}

function drawStatic(ctx: CanvasRenderingContext2D, map: MapData, palette: Palette, font: string) {
  const { cols, rows, cw, cells } = map
  ctx.clearRect(0, 0, cols * cw, rows * LINE)
  for (let k = 0; k < cells.length; k++) {
    const [color, alpha] = palette.tint[cells[k].zone]
    ctx.globalAlpha = alpha
    ctx.fillStyle = color
    ctx.fillRect((k % cols) * cw, ((k / cols) | 0) * LINE, cw + 0.5, LINE + 0.5)
  }
  ctx.globalAlpha = 1
  ctx.font = font
  ctx.textBaseline = 'top'
  for (let k = 0; k < cells.length; k++) {
    const c = cells[k]
    if (c.char === ' ') continue
    ctx.fillStyle = c.color
    ctx.fillText(c.char, (k % cols) * cw, ((k / cols) | 0) * LINE + 1)
  }
}

function label(ctx: CanvasRenderingContext2D, palette: Palette, text: string, x: number, y: number, alignRight: boolean) {
  ctx.font = ctx.font.replace(/^\d+px/, '11px')
  const w = ctx.measureText(text).width + 12
  const lx = alignRight ? x - w - 10 : x + 14
  ctx.fillStyle = palette.labelBg
  ctx.fillRect(lx, y - 2, w, 18)
  ctx.strokeStyle = palette.trail
  ctx.lineWidth = 1
  ctx.strokeRect(lx + 0.5, y - 1.5, w - 1, 17)
  ctx.fillStyle = palette.label
  ctx.fillText(text, lx + 6, y + 2)
}

const fmtElev = (h: number) => `${Math.round(ELEV[0] + h * (ELEV[1] - ELEV[0])).toLocaleString('en-US')} M`

export function GlyphTerrain() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { motion } = useMotionPreference()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const staticLayer = document.createElement('canvas')
    const sctx = staticLayer.getContext('2d')
    if (!sctx) return

    let map: MapData | null = null
    let palette = LIGHT
    let font = ''
    let width = 0
    let height = 0
    let dpr = 1
    let raf = 0
    let visible = true
    let last = 0
    let pointer: { x: number; y: number } | null = null
    const animate = motion === 'on'
    const t0 = performance.now()

    const rebuild = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      if (width === 0 || height === 0) return
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      palette = document.documentElement.classList.contains('dark') ? DARK : LIGHT
      const family = getComputedStyle(document.body).getPropertyValue('--font-mono').trim() || 'ui-monospace, monospace'
      font = `${FONT_SIZE}px ${family}`
      for (const c of [canvas, staticLayer]) {
        c.width = Math.round(width * dpr)
        c.height = Math.round(height * dpr)
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      sctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      sctx.font = font
      const cw = sctx.measureText('M').width || 8
      map = buildMap(width, height, cw, palette)
      drawStatic(sctx, map, palette, font)
      frame(performance.now(), true)
    }

    const frame = (now: number, force = false) => {
      if (!map) return
      if (!force && now - last < 1000 / FPS) return
      last = now
      const t = animate ? (now - t0) / 1000 : 0
      const { cols, cw, cells, water, trail, h } = map

      // Intro: the survey scans the map in from the west, then draws the route.
      const since = animate ? now - t0 : Infinity
      const scan = 1 - Math.pow(1 - Math.min(1, since / 1700), 3)
      const route = Math.min(1, Math.max(0, (since - 1300) / 1700))

      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.save()
      if (scan < 1) {
        ctx.beginPath()
        ctx.rect(0, 0, scan * canvas.width, canvas.height)
        ctx.clip()
      }
      ctx.drawImage(staticLayer, 0, 0)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.font = font
      ctx.textBaseline = 'top'

      // Lake ripples
      for (const k of water) {
        const i = k % cols
        const j = (k / cols) | 0
        const deep = cells[k].zone === Zone.Deep
        const phase = Math.sin(i * 0.33 + j * 0.85 - t * 1.4 + hash2(i, j) * 2.5)
        const char = phase > 0.55 ? '~' : phase > -0.1 ? (deep ? '≈' : '-') : phase > -0.6 ? '·' : ' '
        if (char === ' ') continue
        ctx.fillStyle = palette.glyph[cells[k].zone]
        ctx.fillText(char, i * cw, j * LINE + 1)
      }

      // Cloud shadows drifting east
      const clouds = [
        { y: 0.25, r: 0.22, speed: 0.012, off: 0.1 },
        { y: 0.62, r: 0.28, speed: 0.008, off: 0.55 },
        { y: 0.9, r: 0.18, speed: 0.015, off: 0.8 },
      ]
      for (const c of clouds) {
        const span = width * 1.6
        const cx = (((c.off + t * c.speed) % 1) * span) - width * 0.3
        const cy = c.y * height
        const r = c.r * Math.max(width, height) * 0.6
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r)
        g.addColorStop(0, palette.cloud)
        g.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.ellipse(cx, cy, r * 1.4, r * 0.7, 0, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.restore()
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.font = font
      ctx.textBaseline = 'top'

      if (scan < 1) {
        const sx = scan * width
        const glow = ctx.createLinearGradient(sx - 90, 0, sx, 0)
        glow.addColorStop(0, 'rgba(0,0,0,0)')
        glow.addColorStop(1, palette.trail)
        ctx.globalAlpha = 0.35
        ctx.fillStyle = glow
        ctx.fillRect(sx - 90, 0, 90, height)
        ctx.globalAlpha = 1
        ctx.fillStyle = palette.trail
        ctx.fillRect(sx - 1, 0, 2, height)
      }

      // Trail, marching from trailhead to summit
      const shownTrail = Math.floor(trail.length * route)
      if (shownTrail > 1) {
        ctx.save()
        ctx.beginPath()
        for (let n = 0; n < shownTrail; n++) {
          const k = trail[n]
          const px = (k % cols) * cw + cw / 2
          const py = ((k / cols) | 0) * LINE + LINE / 2
          if (n === 0) ctx.moveTo(px, py)
          else ctx.lineTo(px, py)
        }
        ctx.lineJoin = 'round'
        ctx.lineCap = 'round'
        ctx.strokeStyle = palette.labelBg
        ctx.lineWidth = 6
        ctx.stroke()
        ctx.strokeStyle = palette.trail
        ctx.lineWidth = 2.5
        ctx.setLineDash([7, 6])
        ctx.lineDashOffset = -t * 18
        ctx.stroke()
        ctx.restore()
        ctx.globalAlpha = 1
        const st = map.start
        const tx = (st % cols) * cw
        const ty = ((st / cols) | 0) * LINE
        ctx.font = font
        ctx.fillStyle = palette.trail
        ctx.fillText('○', tx, ty + 1)
        label(ctx, palette, 'TRAILHEAD', tx, ty, false)
        ctx.font = font
      }
      if (route >= 1 && trail.length > 1) {
        const s = map.summit
        const sx = (s % cols) * cw
        const sy = ((s / cols) | 0) * LINE
        ctx.fillStyle = palette.trail
        ctx.font = `bold ${FONT_SIZE + 3}px ${font.split('px ')[1]}`
        ctx.fillText('▲', sx - 2, sy - 2)
        ctx.font = font
        label(ctx, palette, `SUMMIT · ${fmtElev(h[s])}`, sx, sy, sx > width * 0.8)
        ctx.font = font
      }

      // Survey lens
      if (pointer) {
        const { x, y } = pointer
        const i = Math.max(0, Math.min(cols - 1, Math.floor(x / cw)))
        const j = Math.max(0, Math.min(map.rows - 1, Math.floor(y / LINE)))
        const elev = h[j * cols + i]
        ctx.strokeStyle = palette.label
        ctx.globalAlpha = 0.75
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(x, y, 34, 0, Math.PI * 2)
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(x - 46, y)
        ctx.lineTo(x - 26, y)
        ctx.moveTo(x + 26, y)
        ctx.lineTo(x + 46, y)
        ctx.moveTo(x, y - 46)
        ctx.lineTo(x, y - 26)
        ctx.moveTo(x, y + 26)
        ctx.lineTo(x, y + 46)
        ctx.stroke()
        ctx.globalAlpha = 1
        const lat = LAT[0] + (y / height) * (LAT[1] - LAT[0])
        const lon = LON[0] + (x / width) * (LON[1] - LON[0])
        const zone = ['LAKE', 'LAKE', 'SHORE', 'MEADOW', 'FOREST', 'ROCK', 'SNOWFIELD'][zoneFor(elev)]
        const text = `${lat.toFixed(3)}°N ${Math.abs(lon).toFixed(3)}°W · ${fmtElev(elev)} · ${zone}`
        label(ctx, palette, text, x + 30, y + 34, x > width * 0.6)
        ctx.font = font
      }
    }

    const loop = (now: number) => {
      if (visible) frame(now)
      raf = requestAnimationFrame(loop)
    }

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      pointer = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height && e.pointerType === 'mouse' ? { x, y } : null
      if (!animate) frame(performance.now(), true)
    }
    const onLeave = () => {
      pointer = null
      if (!animate) frame(performance.now(), true)
    }

    const ro = new ResizeObserver(() => rebuild())
    ro.observe(canvas)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(canvas)
    const themeObserver = new MutationObserver(() => {
      const next = document.documentElement.classList.contains('dark') ? DARK : LIGHT
      if (next !== palette) rebuild()
    })
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    window.addEventListener('pointermove', onPointer, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)

    document.fonts?.ready.then(() => rebuild())
    rebuild()
    if (animate) raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      themeObserver.disconnect()
      window.removeEventListener('pointermove', onPointer)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [motion])

  return <canvas ref={canvasRef} aria-hidden className="block h-full w-full" />
}
