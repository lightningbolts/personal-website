'use client'

import { useEffect, useRef } from 'react'
import type { Project } from '@/data/projects'
import { SurveyCard } from '@/components/SurveyCard'
import { Reveal } from '@/components/Reveal'
import { useMotionOn } from '@/components/motion/useMotionOn'

interface CardDeckProps {
  projects: Project[]
}

const TOP_REM = 5.5
const STEP_REM = 1.1

// Featured work as a stacked deck. On large screens each card sticks a little lower than
// the last, so scrolling deals the next card over it; the card underneath sinks back
// (shrinks and dims) as it is covered.
export function CardDeck({ projects }: CardDeckProps) {
  const slots = useRef<(HTMLDivElement | null)[]>([])
  const on = useMotionOn()

  useEffect(() => {
    const cards = slots.current
    const reset = () => cards.forEach((el) => el?.firstElementChild && ((el.firstElementChild as HTMLElement).style.cssText = ''))
    if (!on) {
      reset()
      return
    }
    const wide = window.matchMedia('(min-width: 1024px)')
    let raf = 0
    const update = () => {
      raf = 0
      if (!wide.matches) return reset()
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
      const vh = window.innerHeight
      for (let i = 0; i < cards.length - 1; i++) {
        const next = cards[i + 1]
        const inner = cards[i]?.firstElementChild as HTMLElement | null
        if (!next || !inner) continue
        const stickAt = (TOP_REM + (i + 1) * STEP_REM) * rem
        const p = Math.min(1, Math.max(0, (vh - next.getBoundingClientRect().top) / (vh - stickAt)))
        inner.style.transform = `scale(${(1 - 0.06 * p).toFixed(4)}) translateY(${(-p * 12).toFixed(1)}px)`
        inner.style.filter = `brightness(${(1 - 0.5 * p).toFixed(3)})`
        inner.style.transformOrigin = '50% 0%'
      }
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      reset()
    }
  }, [on])

  return (
    <div className="space-y-8 lg:space-y-[18vh] lg:pb-[6vh]">
      {projects.map((project, index) => (
        <div
          key={project.id}
          ref={(el) => {
            slots.current[index] = el
          }}
          className="lg:sticky"
          style={{ top: `calc(${TOP_REM}rem + ${index * STEP_REM}rem)` }}
        >
          <div className="will-change-transform">
            <Reveal y={60}>
              <SurveyCard project={project} index={index} total={projects.length} flip={index % 2 === 1} priority={index === 0} />
            </Reveal>
          </div>
        </div>
      ))}
    </div>
  )
}
