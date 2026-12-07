'use client'

import { useEffect } from 'react'
import { useMotionOn } from '@/components/motion/useMotionOn'

const MIN_SCALE = 0.9
const MAX_RADIUS = 44

// Each home-page section after the hero comes up "out of depth" as it scrolls in: it
// starts slightly smaller with rounded corners, the section above showing around it,
// and grows to full width by the time its top nears the top of the screen.
// Transforms are cleared once a section has fully arrived so sticky content inside it
// (the project deck, the explainer diagrams) behaves normally.
export function SectionDepth() {
  const on = useMotionOn()

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[data-tone]')).slice(1)
    const clear = () =>
      sections.forEach((s) => {
        s.style.transform = ''
        s.style.borderRadius = ''
        s.style.boxShadow = ''
      })
    if (!on) {
      clear()
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const vh = window.innerHeight
      for (const s of sections) {
        const top = s.getBoundingClientRect().top
        const p = Math.min(1, Math.max(0, (vh - top) / (vh * 0.85)))
        if (p >= 1 || p <= 0) {
          if (s.style.transform) {
            s.style.transform = ''
            s.style.borderRadius = ''
            s.style.boxShadow = ''
          }
          continue
        }
        const e = 1 - Math.pow(1 - p, 3)
        s.style.transform = `scale(${(MIN_SCALE + (1 - MIN_SCALE) * e).toFixed(4)})`
        s.style.transformOrigin = '50% 0%'
        s.style.borderRadius = `${(MAX_RADIUS * (1 - e)).toFixed(1)}px ${(MAX_RADIUS * (1 - e)).toFixed(1)}px 0 0`
        s.style.boxShadow = `0 -30px 60px -30px rgb(0 0 0 / ${(0.45 * (1 - e)).toFixed(3)})`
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
      clear()
    }
  }, [on])

  return null
}
