'use client'

import { useMotionValueEvent, useScroll } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { useMotionOn } from '@/components/motion/useMotionOn'

interface ScrubTextProps {
  text: string
  className?: string
}

// A paragraph whose words light up in reading order as it scrolls through the screen.
// One CSS variable (--p) carries the progress; each word derives its own opacity from it.
export function ScrubText({ text, className }: ScrubTextProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const on = useMotionOn()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 88%', 'end 50%'] })
  const onRef = useRef(on)
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    ref.current?.style.setProperty('--p', onRef.current ? v.toFixed(4) : '1')
  })
  useEffect(() => {
    onRef.current = on
    ref.current?.style.setProperty('--p', on ? scrollYProgress.get().toFixed(4) : '1')
  }, [on, scrollYProgress])
  const words = text.split(' ')
  const n = words.length
  return (
    <p ref={ref} className={className} >
      {words.map((word, i) => (
        <span
          key={i}
          style={{ opacity: `clamp(0.16, calc(var(--p) * ${n * 1.15} - ${i} + 1), 1)`, transition: 'opacity 120ms linear' }}
        >
          {word}
          {i < n - 1 ? ' ' : ''}
        </span>
      ))}
    </p>
  )
}
