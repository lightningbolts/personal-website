'use client'

import { motion } from 'framer-motion'
import { duration, ease } from '@/lib/motion'

interface RevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
  /** Distance in px the content rises while fading in. */
  y?: number
  /** Distance in px the content slides in from (positive = from the right). */
  x?: number
  as?: 'div' | 'section' | 'li' | 'article'
}

// Fades and lifts content in once when it scrolls into view.
// With motion off, <MotionConfig> skips the transform and content appears in place.
export function Reveal({ children, className, delay = 0, y = 16, x = 0, as = 'div' }: RevealProps) {
  const Component = motion[as]
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: duration.base, ease, delay }}
    >
      {children}
    </Component>
  )
}
