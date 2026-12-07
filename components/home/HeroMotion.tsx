'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useMotionOn } from '@/components/motion/useMotionOn'

interface HeroMotionProps {
  map: React.ReactNode
  children: React.ReactNode
}

// Leaving the hero pushes the camera into the terrain: the map scales up and darkens
// while the copy lifts away a little faster than the page.
export function HeroMotion({ map, children }: HeroMotionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const on = useMotionOn()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.35])
  const mapY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const mapOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.25])
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-22%'])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <div ref={ref} className="relative">
      <motion.div
        className="hero-map-mask absolute inset-0 origin-[70%_40%]"
        style={on ? { scale, y: mapY, opacity: mapOpacity } : undefined}
      >
        {map}
      </motion.div>
      <motion.div className="relative" style={on ? { y: copyY, opacity: copyOpacity } : undefined}>
        {children}
      </motion.div>
    </div>
  )
}
