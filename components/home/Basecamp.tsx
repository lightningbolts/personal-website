import dynamic from 'next/dynamic'
import { siteConfig } from '@/config/site'
import { telemetry } from '@/config/now'
import { SplitReveal } from '@/components/motion/SplitReveal'
import { HeroMotion } from '@/components/home/HeroMotion'

const GlyphTerrain = dynamic(() => import('@/components/GlyphTerrain').then((m) => m.GlyphTerrain))

export function Basecamp() {
  return (
    <section
      id="basecamp"
      data-waypoint="01"
      data-tone="paper"
      data-waypoint-name="Basecamp"
      aria-labelledby="basecamp-title"
      className="relative overflow-hidden border-b border-border"
    >
      <HeroMotion map={<GlyphTerrain />}>
      <div className="container pointer-events-none relative mx-auto flex min-h-[calc(100svh-6.5rem)] items-center px-4 py-16 sm:px-6 lg:py-20">
        <div className="pointer-events-auto relative z-10 max-w-3xl">
          <p className="label-mono flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
            <span className="text-accent">▲ Station KC-01</span>
            <span aria-hidden className="h-px w-8 bg-border-strong" />
            <span>CS + Applied Math · University of Washington</span>
          </p>

          <h1 id="basecamp-title" className="display-hero mt-6" aria-label="Kairui Cheng">
            <SplitReveal text="Kairui" onMount delay={0.15} stagger={0.05} />
            <br />
            <span className="text-accent">
              <SplitReveal text="Cheng" onMount delay={0.4} stagger={0.05} />
            </span>
          </h1>

          <p className="mt-10 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            I build software where the real world meets the screen: phones that know you&apos;re in
            the same room, toolpaths for 3D printers, and environments that test frontier AI agents.
            Away from the keyboard I&apos;m usually on a PNW trail.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="#readings"
              className="group label-mono inline-flex items-center gap-3 border border-accent px-5 py-3.5 text-accent transition-colors hover:bg-accent hover:text-on-accent"
            >
              <span aria-hidden>▲</span>
              Start at the trailhead
              <span aria-hidden className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
            <a href="#waypoints" className="label-mono text-muted underline decoration-border underline-offset-4 hover:text-foreground">
              Skip to projects
            </a>
            <a href="/resume" className="label-mono text-muted underline decoration-border underline-offset-4 hover:text-foreground">
              Résumé
            </a>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="label-mono text-muted underline decoration-border underline-offset-4 hover:text-foreground"
            >
              GitHub <span aria-hidden>↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

      </div>

      </HeroMotion>

      <div className="relative border-t border-border bg-surface/80 backdrop-blur-sm">
        <dl className="container mx-auto flex flex-wrap gap-x-8 gap-y-2 px-4 py-3 sm:px-6">
          {telemetry.map((item) => (
            <div key={item.label} className="label-mono flex gap-2">
              <dt className="text-accent">{item.label} ▸</dt>
              <dd className="normal-case tracking-normal text-muted">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
