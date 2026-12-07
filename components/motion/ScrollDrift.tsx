'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useMotionOn } from '@/components/motion/useMotionOn'

interface ScrollDriftProps {
  children: React.ReactNode
  className?: string
  /** Horizontal travel in percent of the element's width, from entering to leaving. */
  from?: number
  to?: number
}

// Slides its content sideways as it crosses the screen (scrubbed by scroll).
export function ScrollDrift({ children, className, from = -3, to = 5 }: ScrollDriftProps) {
  const ref = useRef<HTMLDivElement>(null)
  const on = useMotionOn()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], [`${from}%`, `${to}%`])
  return (
    <motion.div ref={ref} className={className} style={on ? { x } : undefined}>
      {children}
    </motion.div>
  )
}
