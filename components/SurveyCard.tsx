'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import type { Project } from '@/data/projects'
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram'
import { Tabs } from '@/components/Tabs'
import type { TabItem } from '@/components/Tabs'
import { accentVar, formatMonth, getProject } from '@/data/projects'

interface SurveyCardProps {
  project: Project
  index: number
  total: number
  /** Image on the left instead of the right */
  flip?: boolean
  priority?: boolean
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="label-mono text-muted underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-current"
    >
      {children} <span aria-hidden>↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

export function Readouts({ items, note }: { items: { label: string; value: string }[]; note?: string }) {
  return (
    <div>
      {note && <p className="label-mono mb-3 text-faint">{note}</p>}
      <dl className="grid grid-cols-2 gap-px overflow-hidden border border-border bg-border sm:grid-cols-3">
        {items.map((item) => (
          <div key={item.label} className="bg-surface-elevated px-3 py-3">
            <dt className="label-mono text-faint">{item.label}</dt>
            <dd className="mt-1 font-mono text-base font-medium text-foreground">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function SurveyCard({ project, index, total, flip, priority }: SurveyCardProps) {
  const [tab, setTab] = useState('overview')
  const [build, setBuild] = useState(project.builds?.[0]?.platform ?? '')
  const accent = accentVar[project.accent ?? 'moss']
  const predecessor = project.lineage ? getProject(project.lineage) : undefined
  const number = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`

  const items: TabItem[] = [
    {
      id: 'overview',
      label: 'Overview',
      content: (
        <div className="space-y-4">
          <p className="leading-relaxed text-foreground/90">{project.longDescription}</p>
          <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
            {project.techStack.map((tech) => (
              <li key={tech} className="label-mono border border-border px-2 py-1 normal-case tracking-normal text-muted">
                {tech}
              </li>
            ))}
          </ul>
        </div>
      ),
    },
  ]

  if (project.architecture) {
    items.push({
      id: 'architecture',
      label: 'Architecture',
      content: (
        <div className="space-y-3">
          <ArchitectureDiagram architecture={project.architecture} title={`${project.title} architecture`} accent={accent} />
          {project.explainer && (
            <a href={`#survey-${project.explainer}`} className="label-mono inline-block text-muted hover:text-foreground">
              Walk through it step by step in the Deep survey <span aria-hidden>↓</span>
            </a>
          )}
        </div>
      ),
    })
  }

  if (project.builds && project.builds.length > 0) {
    const builds = project.builds
    items.push({
      id: 'builds',
      label: 'Builds',
      content: (
        <Tabs
          label={`${project.title} builds`}
          variant="segment"
          accent={accent}
          value={build}
          onChange={setBuild}
          panelClassName="mt-4"
          items={builds.map((b) => ({
            id: b.platform,
            label: b.label,
            content: (
              <div className="space-y-3">
                <p className="label-mono text-muted">{b.techStack.join(' · ')}</p>
                <ul className="space-y-2">
                  {b.highlights.map((h) => (
                    <li key={h} className="flex gap-2 leading-relaxed">
                      <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0" style={{ backgroundColor: accent }} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                {b.repo && <ExternalLink href={b.repo}>{b.label} source</ExternalLink>}
              </div>
            ),
          }))}
        />
      ),
    })
  }

  if (project.results && project.results.length > 0) {
    items.push({
      id: 'results',
      label: 'Results',
      content: <Readouts items={project.results} note={project.resultsNote} />,
    })
  }

  return (
    <article
      id={`project-${project.id}`}
      data-skills={project.skills.join(' ')}
      aria-labelledby={`project-${project.id}-title`}
      className="relative scroll-mt-28 overflow-hidden border border-border bg-surface-elevated shadow-[0_1px_0_var(--border)]"
      style={{ borderTop: `3px solid ${accent}` }}
    >
      <div aria-hidden className="contour-texture contour-texture-layer" />
      <div className={`relative grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10`}>
        <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="label-mono text-faint">
              WPT 04.{index + 1} <span aria-hidden>·</span> <span className="sr-only">entry </span>
              {number}
            </span>
            <span className="label-mono text-faint">
              {formatMonth(project.startDate)}
              {project.endDate ? ` – ${formatMonth(project.endDate)}` : ' →'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <h3 id={`project-${project.id}-title`} className="text-3xl tracking-tight sm:text-4xl" style={{ color: accent }}>
              {project.title}
            </h3>
            {project.flagship && (
              <span className="label-mono border px-2 py-0.5" style={{ borderColor: accent, color: accent }}>
                ◆ Flagship
              </span>
            )}
          </div>
          <p className="label-mono mt-2 normal-case tracking-normal text-foreground">{project.tagline}</p>
          {project.role && <p className="label-mono mt-1 text-muted">{project.role}</p>}
          {predecessor && (
            <p className="label-mono mt-2 text-muted">
              v1{' '}
              <a href={predecessor.demo ?? predecessor.github} className="underline underline-offset-4 hover:text-foreground">
                {predecessor.title}
              </a>{' '}
              <span aria-hidden>→</span> v2 {project.title}
            </p>
          )}

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            {project.github && <ExternalLink href={project.github}>Source</ExternalLink>}
            {project.demo && <ExternalLink href={project.demo}>Live</ExternalLink>}
            {project.caseStudy && (
              <Link
                href={`/projects/${project.id}`}
                className="label-mono text-muted underline decoration-border underline-offset-4 hover:text-foreground"
              >
                Case study →
              </Link>
            )}
          </div>

          <Tabs
            className="mt-6 border-t border-border pt-5"
            panelClassName="mt-5"
            label={`${project.title} details`}
            items={items}
            value={tab}
            onChange={setTab}
            accent={accent}
          />
        </div>

        <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
          <div className="crop-marks lg:sticky lg:top-32">
            <div className="relative aspect-[4/3] overflow-hidden border border-border bg-panel">
              <Image
                src={project.image}
                alt={`Screenshot of ${project.title}`}
                fill
                priority={priority}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
