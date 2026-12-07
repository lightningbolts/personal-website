'use client'

import { motion } from 'framer-motion'

interface DrawLineProps {
  className?: string
  delay?: number
}

// A rule that draws itself left to right the first time it scrolls into view.
export function DrawLine({ className, delay = 0 }: DrawLineProps) {
  return (
    <motion.span
      aria-hidden
      className={className}
      style={{ originX: 0 }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 1 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    />
  )
}
