'use client'

import { motion } from 'framer-motion'

interface DrawLineProps {
  className?: string
  delay?: number
  axis?: 'x' | 'y'
}

// A rule that draws itself (left to right, or top to bottom) the first time it scrolls into view.
export function DrawLine({ className, delay = 0, axis = 'x' }: DrawLineProps) {
  const vertical = axis === 'y'
  return (
    <motion.span
      aria-hidden
      className={className}
      style={vertical ? { originY: 0 } : { originX: 0 }}
      initial={vertical ? { scaleY: 0 } : { scaleX: 0 }}
      whileInView={vertical ? { scaleY: 1 } : { scaleX: 1 }}
      viewport={{ once: true, amount: vertical ? 0.2 : 1 }}
      transition={{ duration: vertical ? 1.4 : 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    />
  )
}
