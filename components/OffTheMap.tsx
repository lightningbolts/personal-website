'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { Reveal } from '@/components/Reveal'
import { BigTitle } from '@/components/home/BigTitle'

const GlyphTerrain = dynamic(() => import('@/components/GlyphTerrain').then((m) => m.GlyphTerrain), { ssr: false })

interface Bearing {
  label: string
  href: string
  note: string
}

const bearings: Bearing[] = [
  { label: 'Basecamp', href: '/', note: 'start from the top' },
  { label: 'Field log', href: '/projects', note: 'every project' },
  { label: 'Field notes', href: '/blog', note: 'writing' },
  { label: 'Readings', href: '/about', note: 'the full story' },
]

// 404: the trail ran out. The hero's glyph map sits behind the copy, faded on the reading side.
export function OffTheMap() {
  return (
    <section data-tone="paper" className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden py-24">
      <div aria-hidden className="hero-map-mask absolute inset-0 -z-10">
        <GlyphTerrain />
      </div>
      <div className="container mx-auto px-4 sm:px-6">
        <Reveal>
          <p className="label-mono flex items-center gap-3 text-faint">
            <span className="whitespace-nowrap text-accent">ERR 404</span>
            <span aria-hidden className="h-px w-8 bg-border-strong" />
            <span>No survey data here</span>
          </p>
        </Reveal>
        <BigTitle as="h1" id="not-found-title" lead="You’ve wandered off the" emphasis="map." className="mt-6" />
        <Reveal delay={0.3}>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            The page you were looking for isn’t here. It may have moved, or the link was mistyped.
            Pick a bearing and head back to marked trail.
          </p>
        </Reveal>
        <ul className="mt-10 max-w-xl border-t border-border">
          {bearings.map((b, i) => (
            <Reveal as="li" key={b.href} x={-40} y={0} delay={0.4 + i * 0.08}>
              <Link href={b.href} className="group flex items-center gap-4 border-b border-border py-4">
                <span className="text-xl text-foreground">{b.label}</span>
                <span aria-hidden className="flex-1 border-b border-dotted border-border-strong" />
                <span className="label-mono text-muted group-hover:text-foreground">{b.note}</span>
                <span aria-hidden className="text-accent transition-transform group-hover:translate-x-0.5">→</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
