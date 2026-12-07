'use client'

import { animate, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useMotionOn } from '@/components/motion/useMotionOn'

interface CountUpProps {
  value: string
}

// Counts the first number in a readout ("$10,000+", "up to 10/week") up from zero
// the first time it scrolls into view. Text around the number is kept as is.
export function CountUp({ value }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const on = useMotionOn()
  const match = /\d[\d,]*(\.\d+)?/.exec(value)
  const target = match ? Number(match[0].replace(/,/g, '')) : NaN
  const [current, setCurrent] = useState<number | null>(null)

  useEffect(() => {
    if (!inView || !on || Number.isNaN(target)) return
    const controls = animate(0, target, {
      duration: Math.min(1.8, 0.6 + Math.log10(target + 1) * 0.35),
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setCurrent(v),
    })
    return () => controls.stop()
  }, [inView, on, target])

  if (!match || !on) return <span ref={ref}>{value}</span>
  const decimals = match[1] ? match[1].length - 1 : 0
  const shown = (current ?? 0).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
  return (
    <span ref={ref}>
      <span className="sr-only">{value}</span>
      <span aria-hidden className="tabular-nums">
        {value.slice(0, match.index)}
        {shown}
        {value.slice(match.index + match[0].length)}
      </span>
    </span>
  )
}
