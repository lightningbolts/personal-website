'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useMotionOn } from '@/components/motion/useMotionOn'

interface TopoUnderlineProps {
  className?: string
}

const LINES = [
  'M2 10 C 90 2, 160 18, 250 9 S 420 3, 520 11 S 690 17, 798 7',
  'M2 20 C 110 13, 190 27, 290 19 S 450 12, 560 21 S 710 26, 798 17',
  'M2 30 C 70 24, 170 36, 270 29 S 430 23, 540 31 S 700 35, 798 27',
]

// Three contour lines drawn under a heading as it scrolls up the screen.
export function TopoUnderline({ className }: TopoUnderlineProps) {
  const ref = useRef<HTMLDivElement>(null)
  const on = useMotionOn()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 95%', 'start 45%'] })
  const draws = [
    useTransform(scrollYProgress, [0, 0.7], [0, 1]),
    useTransform(scrollYProgress, [0.12, 0.85], [0, 1]),
    useTransform(scrollYProgress, [0.25, 1], [0, 1]),
  ]
  return (
    <div ref={ref} aria-hidden className={className}>
    <svg viewBox="0 0 800 38" preserveAspectRatio="none" className="h-full w-full" fill="none">
      {LINES.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          stroke="currentColor"
          strokeWidth={i === 0 ? 4 : 2}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ pathLength: on ? draws[i] : 1, opacity: 1 - i * 0.28 }}
        />
      ))}
    </svg>
    </div>
  )
}
