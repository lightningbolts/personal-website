'use client'

import { useEffect, useState } from 'react'
import { useMotionPreference } from '@/components/MotionPreference'

interface MotionToggleProps {
  className?: string
}

export function MotionToggle({ className }: MotionToggleProps) {
  const { motion, toggleMotion } = useMotionPreference()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Reserve the space before hydration so the nav doesn't shift.
  if (!mounted) {
    return <span className={`label-mono inline-block w-[9.5rem] ${className ?? ''}`} aria-hidden />
  }

  const paused = motion === 'off'

  return (
    <button
      type="button"
      onClick={toggleMotion}
      aria-pressed={paused}
      className={`label-mono inline-flex w-[9.5rem] items-center whitespace-nowrap justify-center gap-1.5 border border-border px-2.5 py-1.5 text-muted transition-colors hover:border-border-strong hover:text-foreground ${className ?? ''}`}
    >
      <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${paused ? 'bg-faint' : 'bg-accent'}`} />
      {paused ? 'Resume motion' : 'Pause motion'}
    </button>
  )
}
