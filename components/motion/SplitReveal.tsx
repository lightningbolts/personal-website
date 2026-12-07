'use client'

import { motion } from 'framer-motion'
import { ease } from '@/lib/motion'
import { useMotionOn } from '@/components/motion/useMotionOn'

interface SplitRevealProps {
  text: string
  className?: string
  /** Seconds before the first letter moves. */
  delay?: number
  /** Seconds between letters. */
  stagger?: number
  /** Play on mount instead of when scrolled into view (for the hero). */
  onMount?: boolean
}

// Letters rise out of a mask one after another. Words stay whole so lines wrap normally;
// screen readers get the plain text from aria-label.
export function SplitReveal({ text, className, delay = 0, stagger = 0.035, onMount = false }: SplitRevealProps) {
  const on = useMotionOn()
  if (!on) return <span className={className}>{text}</span>
  const words = text.split(' ')
  let index = 0
  const trigger = onMount
    ? { initial: 'hidden', animate: 'shown' }
    : { initial: 'hidden', whileInView: 'shown', viewport: { once: true, amount: 0.5 } }
  return (
    <motion.span
      aria-label={text}
      role="text"
      className={className}
      {...trigger}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {words.map((word, w) => (
        <span key={`${word}-${w}`} aria-hidden className="inline-block whitespace-nowrap">
          {Array.from(word).map((ch) => {
            const i = index++
            return (
              <span key={i} className="-mb-[0.22em] inline-block overflow-hidden pb-[0.22em] align-bottom">
                <motion.span
                  className="inline-block"
                  variants={{
                    hidden: { y: '105%', rotate: 8 },
                    shown: { y: '0%', rotate: 0, transition: { duration: 0.7, ease } },
                  }}
                >
                  {ch}
                </motion.span>
              </span>
            )
          })}
          {w < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </motion.span>
  )
}
