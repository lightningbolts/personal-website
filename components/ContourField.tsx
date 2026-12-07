'use client'

import { useEffect, useRef } from 'react'
import { useMotionPreference } from '@/components/MotionPreference'

// Hero instrument: a topographic contour map (marching squares over fractal noise),
// a slow scan line that brightens the contours it passes, peak readouts, and a
// survey-marker cursor that shows fake coordinates around Seattle and the Cascades.
// Decorative only (aria-hidden); a static frame is drawn when motion is off.

const CELL = 9
const LEVELS = 11
const FPS = 30
const LAT = [47.9, 47.3] // top → bottom
const LON = [-122.5, -121.3] // left → right
const ELEV = [40, 2400] // metres

// ---------- noise ----------
function makePerm(seed: number) {
  const p = Array.from({ length: 256 }, (_, i) => i)
  let s = seed
  for (let i = 255; i > 0; i--) {
    s = (s * 16807) % 2147483647
    const j = s % (i + 1)
    ;[p[i], p[j]] = [p[j], p[i]]
  }
  return [...p, ...p]
}
const perm = makePerm(1847)
const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10)
function grad(h: number, x: number, y: number) {
  const g = h & 7
  const u = g < 4 ? x : y
  const v = g < 4 ? y : x
  return (g & 1 ? -u : u) + (g & 2 ? -2 * v : 2 * v)
}
function noise(x: number, y: number) {
  const X = Math.floor(x) & 255
  const Y = Math.floor(y) & 255
  const xf = x - Math.floor(x)
  const yf = y - Math.floor(y)
  const u = fade(xf)
  const v = fade(yf)
  const aa = perm[perm[X] + Y]
  const ab = perm[perm[X] + Y + 1]
  const ba = perm[perm[X + 1] + Y]
  const bb = perm[perm[X + 1] + Y + 1]
  const x1 = grad(aa, xf, yf) + u * (grad(ba, xf - 1, yf) - grad(aa, xf, yf))
  const x2 = grad(ab, xf, yf - 1) + u * (grad(bb, xf - 1, yf - 1) - grad(ab, xf, yf - 1))
  return (x1 + v * (x2 - x1)) / 4 + 0.5
}
function terrain(x: number, y: number) {
  return noise(x, y) * 0.62 + noise(x * 2.1 + 5.3, y * 2.1 + 1.7) * 0.27 + noise(x * 4.3 + 9.1, y * 4.3 + 3.3) * 0.11
}

// ---------- marching squares ----------
type Seg = [number, number, number, number]
function contours(field: Float32Array, cols: number, rows: number, level: number): Seg[] {
  const segs: Seg[] = []
  const at = (i: number, j: number) => field[j * cols + i]
  const lerp = (a: number, b: number) => (level - a) / (b - a || 1e-6)
  for (let j = 0; j < rows - 1; j++) {
    for (let i = 0; i < cols - 1; i++) {
      const a = at(i, j)
      const b = at(i + 1, j)
      const c = at(i + 1, j + 1)
      const d = at(i, j + 1)
      const idx = (a > level ? 8 : 0) | (b > level ? 4 : 0) | (c > level ? 2 : 0) | (d > level ? 1 : 0)
      if (idx === 0 || idx === 15) continue
      const x = i * CELL
      const y = j * CELL
      const top: [number, number] = [x + lerp(a, b) * CELL, y]
      const right: [number, number] = [x + CELL, y + lerp(b, c) * CELL]
      const bottom: [number, number] = [x + lerp(d, c) * CELL, y + CELL]
      const left: [number, number] = [x, y + lerp(a, d) * CELL]
      const push = (p: [number, number], q: [number, number]) => segs.push([p[0], p[1], q[0], q[1]])
      switch (idx) {
        case 1: case 14: push(left, bottom); break
        case 2: case 13: push(bottom, right); break
        case 3: case 12: push(left, right); break
        case 4: case 11: push(top, right); break
        case 5: push(left, top); push(bottom, right); break
        case 6: case 9: push(top, bottom); break
        case 7: case 8: push(left, top); break
        case 10: push(top, right); push(left, bottom); break
      }
    }
  }
  return segs
}

function cssVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || '#888'
}

export function ContourField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { motion } = useMotionPreference()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const animate = motion === 'on'

    let width = 0
    let height = 0
    let cols = 0
    let rows = 0
    let field = new Float32Array(0)
    let colors = { ink: '#000', accent: '#3f5f3a', muted: '#555' }
    let pointer: { x: number; y: number } | null = null
    let visible = true
    let frame = 0
    let last = 0
    const start = performance.now()

    const readColors = () => {
      colors = { ink: cssVar('--foreground'), accent: cssVar('--accent'), muted: cssVar('--muted') }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = Math.ceil(width / CELL) + 1
      rows = Math.ceil(height / CELL) + 1
      field = new Float32Array(cols * rows)
    }

    const sample = (t: number) => {
      const drift = t * 0.012
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          field[j * cols + i] = terrain(i * 0.035 + drift, j * 0.035 + 2.4)
        }
      }
    }

    const peaks = () => {
      const found: { x: number; y: number; v: number }[] = []
      const r = 4
      for (let j = r; j < rows - r; j += 2) {
        for (let i = r; i < cols - r; i += 2) {
          const v = field[j * cols + i]
          let isMax = true
          for (let dj = -r; dj <= r && isMax; dj++) {
            for (let di = -r; di <= r; di++) {
              if ((di || dj) && field[(j + dj) * cols + i + di] > v) {
                isMax = false
                break
              }
            }
          }
          if (isMax && v > 0.6) found.push({ x: i * CELL, y: j * CELL, v })
        }
      }
      return found.sort((a, b) => b.v - a.v).slice(0, 3)
    }

    const elevationAt = (v: number) => Math.round(ELEV[0] + Math.min(1, Math.max(0, (v - 0.25) / 0.6)) * (ELEV[1] - ELEV[0]))

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height)
      sample(animate ? t : 0)

      const scanX = animate ? ((t * 0.045) % 1.4) * width - width * 0.2 : -9999
      const band = 70

      for (let l = 1; l <= LEVELS; l++) {
        const level = 0.22 + (l / (LEVELS + 1)) * 0.62
        const segs = contours(field, cols, rows, level)
        const major = l % 4 === 0
        ctx.lineWidth = major ? 1.1 : 0.7
        ctx.strokeStyle = colors.ink
        ctx.globalAlpha = major ? 0.42 : 0.2
        ctx.beginPath()
        for (const s of segs) {
          ctx.moveTo(s[0], s[1])
          ctx.lineTo(s[2], s[3])
        }
        ctx.stroke()

        if (animate) {
          ctx.save()
          ctx.beginPath()
          ctx.rect(scanX - band, 0, band, height)
          ctx.clip()
          ctx.strokeStyle = colors.accent
          ctx.globalAlpha = 0.9
          ctx.lineWidth = major ? 1.6 : 1.1
          ctx.beginPath()
          for (const s of segs) {
            ctx.moveTo(s[0], s[1])
            ctx.lineTo(s[2], s[3])
          }
          ctx.stroke()
          ctx.restore()
        }
      }

      // scan line
      if (animate) {
        ctx.globalAlpha = 0.7
        ctx.strokeStyle = colors.accent
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(scanX, 0)
        ctx.lineTo(scanX, height)
        ctx.stroke()
      }

      // peaks
      ctx.font = '500 11px ui-monospace, "JetBrains Mono", monospace'
      for (const p of peaks()) {
        ctx.globalAlpha = 0.95
        ctx.fillStyle = colors.accent
        ctx.beginPath()
        ctx.moveTo(p.x, p.y - 5)
        ctx.lineTo(p.x + 4.5, p.y + 3)
        ctx.lineTo(p.x - 4.5, p.y + 3)
        ctx.closePath()
        ctx.fill()
        ctx.fillStyle = colors.ink
        ctx.globalAlpha = 0.8
        ctx.fillText(`${elevationAt(p.v).toLocaleString('en-US')} m`, p.x + 8, p.y + 4)
      }

      // survey marker
      if (pointer) {
        const { x, y } = pointer
        const i = Math.min(cols - 1, Math.max(0, Math.round(x / CELL)))
        const j = Math.min(rows - 1, Math.max(0, Math.round(y / CELL)))
        const lat = LAT[0] + (y / height) * (LAT[1] - LAT[0])
        const lon = LON[0] + (x / width) * (LON[1] - LON[0])
        const elev = elevationAt(field[j * cols + i])
        ctx.globalAlpha = 0.9
        ctx.strokeStyle = colors.accent
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(x - 12, y)
        ctx.lineTo(x - 4, y)
        ctx.moveTo(x + 4, y)
        ctx.lineTo(x + 12, y)
        ctx.moveTo(x, y - 12)
        ctx.lineTo(x, y - 4)
        ctx.moveTo(x, y + 4)
        ctx.lineTo(x, y + 12)
        ctx.stroke()
        const label = `${lat.toFixed(4)}°N ${Math.abs(lon).toFixed(4)}°W · ELEV ${elev} m`
        const tw = ctx.measureText(label).width
        const lx = Math.min(x + 16, width - tw - 10)
        const ly = y > 30 ? y - 16 : y + 26
        ctx.globalAlpha = 0.92
        ctx.fillStyle = cssVar('--surface-elevated')
        ctx.fillRect(lx - 5, ly - 12, tw + 10, 17)
        ctx.globalAlpha = 1
        ctx.fillStyle = colors.ink
        ctx.fillText(label, lx, ly)
      }
      ctx.globalAlpha = 1
    }

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop)
      if (!visible || now - last < 1000 / FPS) return
      last = now
      draw((now - start) / 1000)
    }

    readColors()
    resize()
    draw(0)
    if (animate) frame = requestAnimationFrame(loop)

    const onResize = () => {
      resize()
      draw((performance.now() - start) / 1000)
    }
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top }
      if (!animate) draw(0)
    }
    const onLeave = () => {
      pointer = null
      if (!animate) draw(0)
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(canvas)
    const themeObserver = new MutationObserver(() => {
      readColors()
      if (!animate) draw(0)
    })
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    window.addEventListener('resize', onResize)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(frame)
      io.disconnect()
      themeObserver.disconnect()
      window.removeEventListener('resize', onResize)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
    }
  }, [motion])

  return <canvas ref={canvasRef} aria-hidden className="h-full w-full cursor-crosshair" />
}
