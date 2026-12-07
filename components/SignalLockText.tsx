'use client'

import { useEffect, useRef, useState } from 'react'
import { useMotionPreference } from '@/components/MotionPreference'

interface SignalLockTextProps {
  words: string[]
  /** ms each word stays locked */
  interval?: number
  className?: string
}

const NOISE = '░▒▓01<>/\\'
const SCRAMBLE_MS = 320

// Cycles through words with a "tuning a radio" effect: characters scramble, then lock in.
// Pauses on hover/focus. With motion off it shows the first word only.
export function SignalLockText({ words, interval = 2800, className }: SignalLockTextProps) {
  const { motion } = useMotionPreference()
  const [index, setIndex] = useState(0)
  const [display, setDisplay] = useState(words[0])
  const paused = useRef(false)
  const longest = Math.max(...words.map((w) => w.length))

  useEffect(() => {
    if (motion === 'off') {
      setIndex(0)
      setDisplay(words[0])
      return
    }
    const timer = window.setInterval(() => {
      if (paused.current || document.hidden) return
      setIndex((i) => (i + 1) % words.length)
    }, interval)
    return () => window.clearInterval(timer)
  }, [motion, interval, words])

  useEffect(() => {
    const target = words[index]
    if (motion === 'off') {
      setDisplay(target)
      return
    }
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / SCRAMBLE_MS)
      const locked = Math.floor(t * target.length)
      let out = target.slice(0, locked)
      for (let i = locked; i < target.length; i++) {
        out += target[i] === ' ' ? ' ' : NOISE[Math.floor(Math.random() * NOISE.length)]
      }
      setDisplay(out)
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [index, motion, words])

  return (
    <span
      className={className}
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden className="inline-block whitespace-pre text-left" style={{ minWidth: `${longest}ch` }}>
        {display}
      </span>
    </span>
  )
}
