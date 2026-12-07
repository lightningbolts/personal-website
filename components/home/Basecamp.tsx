import dynamic from 'next/dynamic'
import { siteConfig } from '@/config/site'
import { telemetry } from '@/config/now'
import { SignalLockText } from '@/components/SignalLockText'

const ContourField = dynamic(() => import('@/components/ContourField').then((m) => m.ContourField))

const buildWords = ['cross-platform apps', 'RL environments', '3D slicing tools', 'data pipelines']

export function Basecamp() {
  return (
    <section
      id="basecamp"
      data-waypoint="01"
      data-waypoint-name="Basecamp"
      aria-labelledby="basecamp-title"
      className="relative overflow-hidden border-b border-border"
    >
      <div className="container relative mx-auto grid min-h-[calc(100svh-5rem)] items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-20">
        <div className="relative z-10 lg:col-span-7">
          <p className="label-mono text-muted">CS + Applied Math · University of Washington · Seattle</p>

          <h1 id="basecamp-title" className="mt-6 text-7xl leading-[0.92] tracking-tight sm:text-8xl lg:text-[8.5rem]">
            Kairui
            <br />
            Cheng<span className="text-accent">.</span>
          </h1>

          <p className="mt-8 font-mono text-base text-foreground sm:text-lg">
            <span className="text-accent" aria-hidden>
              ▸{' '}
            </span>
            I build <SignalLockText words={buildWords} className="font-medium text-accent" />
          </p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            I build software where the real world meets the screen: phones that know you&apos;re in
            the same room, toolpaths for 3D printers, and environments that test frontier AI agents.
            Away from the keyboard I&apos;m usually on a PNW trail.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="#waypoints"
              className="group inline-flex items-center gap-2 border border-accent bg-accent px-6 py-3 font-medium text-on-accent transition-colors hover:bg-accent-hover"
            >
              Explore the work
              <span aria-hidden className="transition-transform group-hover:translate-y-0.5">
                ↓
              </span>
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

        <div className="pointer-events-auto absolute inset-0 opacity-25 lg:relative lg:inset-auto lg:col-span-5 lg:h-[34rem] lg:opacity-100">
          <ContourField />
        </div>
      </div>

      <div className="border-t border-border bg-surface/70 backdrop-blur-sm">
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
