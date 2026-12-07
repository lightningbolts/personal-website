'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useMotionOn } from '@/components/motion/useMotionOn'
import { hash2 } from '@/lib/noise'

interface RidgeSeamProps {
  /** Changes the skyline so neighbouring seams differ. */
  seed: number
}

const POINTS = 26

function ridge(seed: number, amp: number): string {
  // Peaks in a 1000 × 100 box; y = 100 is the section's top edge.
  let d = 'M0 100 L0 100'
  for (let k = 0; k <= POINTS; k++) {
    const x = (k / POINTS) * 1000
    const big = hash2(k * 0.7, seed) * 0.75 + 0.25
    const small = hash2(seed, k * 1.3) * 0.35
    const peak = k % 2 === 0 ? big : small
    const envelope = 0.55 + 0.45 * Math.sin((k / POINTS) * Math.PI * (1.3 + (seed % 3) * 0.4) + seed)
    d += ` L${x.toFixed(1)} ${(100 - peak * envelope * 100 * amp).toFixed(1)}`
  }
  return `${d} L1000 100 Z`
}

// The top edge of a section, drawn as a mountain skyline in the section's own colour.
// As the section scrolls up, its peaks rise into the section above and then settle flat.
export function RidgeSeam({ seed }: RidgeSeamProps) {
  const ref = useRef<HTMLDivElement>(null)
  const on = useMotionOn()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 20%'] })
  // Rise over the first third, hold, then flatten.
  const amp = useTransform(scrollYProgress, [0, 0.3, 0.55, 1], [0.15, 1, 1, 0.08])
  const d = useTransform(amp, (a) => ridge(seed, a))
  const staticD = ridge(seed, 0.35)
  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-x-0 bottom-full z-[1] h-[16vh] min-h-24">
      <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <motion.path d={on ? d : staticD} style={{ fill: 'var(--background)' }} />
        <motion.path
          d={on ? d : staticD}
          fill="none"
          style={{ stroke: 'var(--accent)' }}
          strokeWidth={1.5}
          strokeOpacity={0.55}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  )
}
