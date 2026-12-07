'use client'

import { useEffect, useState } from 'react'
import type { ExplainerId } from '@/data/projects'
import { explainers } from '@/data/explainers'
import { accentVar } from '@/data/projects'
import { Explainer } from '@/components/explainers/Explainer'
import { Tabs } from '@/components/Tabs'
import { Reveal } from '@/components/Reveal'

export function DeepSurvey() {
  const [active, setActive] = useState<ExplainerId>('click')

  // Deep links: #survey-kestrel selects and scrolls to that explainer.
  useEffect(() => {
    const fromHash = () => {
      const match = window.location.hash.match(/^#survey-(click|kestrel|wtbb)$/)
      if (match) {
        setActive(match[1] as ExplainerId)
        document.getElementById('survey')?.scrollIntoView()
      }
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [])

  function choose(id: string) {
    setActive(id as ExplainerId)
    history.replaceState(null, '', `#survey-${id}`)
  }

  const current = explainers.find((e) => e.id === active) ?? explainers[0]

  return (
    <section
      id="survey"
      data-waypoint="05"
      data-tone="sage"
      data-waypoint-name="Deep survey"
      aria-labelledby="survey-title"
      className="relative scroll-mt-20 border-b border-border py-24 sm:py-32"
    >
      <div aria-hidden className="contour-texture contour-texture-layer" />
      <div className="container relative mx-auto px-4 sm:px-6">
        <Reveal className="mb-12">
          <p className="label-mono flex flex-wrap items-center gap-x-3 text-faint">
            <span className="text-accent">WPT 05</span>
            <span aria-hidden className="h-px w-8 bg-border-strong" />
            <span>Deep survey</span>
            <span aria-hidden>·</span>
            <span>{explainers.length} expeditions</span>
          </p>
          <h2 id="survey-title" className="mt-6">
            <span className="block text-2xl font-medium tracking-tight text-muted sm:text-3xl lg:text-4xl">How it</span>
            <span className="display-xl mt-1 block text-accent">works.</span>
          </h2>
        </Reveal>

        <Tabs
          label="Choose an explainer"
          value={active}
          onChange={choose}
          accent={accentVar[current.accent]}
          panelClassName="mt-10"
          items={explainers.map((e, i) => ({
            id: e.id,
            label: (
              <>
                05.{i + 1} {e.tabLabel}
              </>
            ),
            content: <Explainer explainer={e} />,
          }))}
        />
      </div>
    </section>
  )
}
