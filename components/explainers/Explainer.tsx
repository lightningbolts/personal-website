'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import type { Explainer as ExplainerData } from '@/data/explainers'
import { accentVar } from '@/data/projects'
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram'
import { Dialog } from '@/components/explainers/Dialog'

const interactives = {
  click: dynamic(() => import('@/components/explainers/HandshakeDemo').then((m) => m.HandshakeDemo), {
    loading: () => <p className="label-mono text-muted">Loading…</p>,
  }),
  kestrel: dynamic(() => import('@/components/explainers/ReplayBill').then((m) => m.ReplayBill), {
    loading: () => <p className="label-mono text-muted">Loading…</p>,
  }),
  wtbb: dynamic(() => import('@/components/explainers/PitchCaller').then((m) => m.PitchCaller), {
    loading: () => <p className="label-mono text-muted">Loading…</p>,
  }),
}

interface ExplainerProps {
  explainer: ExplainerData
  /** Show the "Read the case study" link (hidden on the case study page itself) */
  showCaseStudyLink?: boolean
}

// Scrollytelling: the diagram stays put while steps scroll by; the step nearest the
// middle of the screen decides what's highlighted.
export function Explainer({ explainer, showCaseStudyLink = true }: ExplainerProps) {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const stepRefs = useRef<(HTMLLIElement | null)[]>([])
  const accent = accentVar[explainer.accent]
  const Interactive = interactives[explainer.id]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step))
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    stepRefs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div>
      <h3 className="max-w-3xl text-3xl leading-tight tracking-tight sm:text-4xl">{explainer.question}</h3>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="border border-border bg-surface-elevated p-4 sm:p-6 lg:sticky lg:top-28">
            <p className="label-mono mb-4 flex justify-between text-faint">
              <span>Survey diagram</span>
              <span>
                Step {active + 1} / {explainer.steps.length}
              </span>
            </p>
            <ArchitectureDiagram
              architecture={explainer.architecture}
              title={`${explainer.tabLabel} diagram`}
              highlight={explainer.steps[active]?.highlight}
              accent={accent}
              showCaption={false}
            />
          </div>
        </div>

        <ol className="space-y-6 lg:col-span-5 lg:space-y-[28vh] lg:py-[8vh]">
          {explainer.steps.map((step, i) => (
            <li
              key={step.title}
              data-step={i}
              ref={(el) => {
                stepRefs.current[i] = el
              }}
              className={`border-l-2 pl-5 transition-colors duration-300 ${i === active ? '' : 'lg:opacity-60'}`}
              style={{ borderColor: i === active ? accent : 'var(--border)' }}
            >
              <p className="label-mono" style={{ color: accent }}>
                Step {i + 1}
              </p>
              <h4 className="mt-1 text-2xl tracking-tight">{step.title}</h4>
              <p className="mt-2 leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-6">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="label-mono border px-4 py-2 transition-colors hover:bg-foreground/5"
          style={{ borderColor: accent, color: accent }}
        >
          Try it: {explainer.tryLabel} <span aria-hidden>↗</span>
        </button>
        {showCaseStudyLink && (
          <Link href={`/projects/${explainer.projectId}`} className="label-mono text-muted hover:text-foreground">
            Read the case study →
          </Link>
        )}
      </div>

      {explainer.footnote && <p className="mt-4 max-w-3xl text-sm text-faint">{explainer.footnote}</p>}

      {explainer.learned.length > 0 && (
        <div className="mt-8">
          <p className="label-mono text-faint">What I learned</p>
          <ul className="mt-3 space-y-2">
            {explainer.learned.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed">
                <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0" style={{ backgroundColor: accent }} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} title={explainer.tryLabel}>
        {open && <Interactive />}
      </Dialog>
    </div>
  )
}
