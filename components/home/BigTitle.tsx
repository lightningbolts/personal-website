import type { ReactNode } from 'react'
import { ScrollDrift } from '@/components/motion/ScrollDrift'
import { SplitReveal } from '@/components/motion/SplitReveal'
import { TopoUnderline } from '@/components/motion/TopoUnderline'

interface BigTitleProps {
  id: string
  /** Small line above the big word */
  lead: string
  /** The huge accent-coloured word */
  emphasis: string
  /** Rendered right after the big word (e.g. a blinking cursor) */
  suffix?: ReactNode
  className?: string
  /** Heading level: h2 for home sections, h1 for page titles */
  as?: 'h1' | 'h2'
}

// Section title: a small lead-in, then one huge word whose letters rise in, which drifts
// sideways with scroll and has contour lines drawn under it.
export function BigTitle({ id, lead, emphasis, suffix, className, as: Tag = 'h2' }: BigTitleProps) {
  return (
    <Tag id={id} className={className} aria-label={`${lead} ${emphasis}`}>
      <span aria-hidden className="block text-2xl font-medium tracking-tight text-muted sm:text-3xl lg:text-4xl">
        <SplitReveal text={lead} stagger={0.02} />
      </span>
      <ScrollDrift className="mt-1" from={-2} to={6}>
        <span aria-hidden className="display-xl block text-accent">
          <SplitReveal text={emphasis} delay={0.15} />
          {suffix}
        </span>
      </ScrollDrift>
      <TopoUnderline className="mt-4 h-7 w-[min(100%,34rem)] text-accent" />
    </Tag>
  )
}
