'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import type { Project } from '@/data/projects'
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram'
import { Tabs } from '@/components/Tabs'
import { CountUp } from '@/components/motion/CountUp'
import { useMotionOn } from '@/components/motion/useMotionOn'
import { accentVar, formatMonth, getProject } from '@/data/projects'

interface SurveyCardProps {
  project: Project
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
            <dd className="mt-1 font-mono text-base font-medium text-foreground">
              <CountUp value={item.value} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

// A collapsible section of a project card, opened like unfolding a map.
function Fold({ label, hint, accent, children }: { label: string; hint: string; accent: string; children: React.ReactNode }) {
  return (
    <details className="group py-3">
      <summary className="label-mono flex cursor-pointer list-none items-center gap-3 text-muted hover:text-foreground [&::-webkit-details-marker]:hidden">
        <span aria-hidden className="transition-transform group-open:rotate-90" style={{ color: accent }}>
          ▸
        </span>
        <span className="text-foreground">{label}</span>
        <span className="truncate normal-case tracking-normal text-faint">{hint}</span>
      </summary>
      <div className="pt-4">{children}</div>
    </details>
  )
}

export function SurveyCard({ project, flip, priority }: SurveyCardProps) {
  const motionOn = useMotionOn()
  const [build, setBuild] = useState(project.builds?.[0]?.platform ?? '')
  const accent = accentVar[project.accent ?? 'moss']
  const predecessor = project.lineage ? getProject(project.lineage) : undefined
  const builds = project.builds ?? []
  const status = project.status === 'in-progress' ? 'In progress' : project.status === 'archived' ? 'Archived' : 'Live'

  return (
    <article
      id={`project-${project.id}`}
      data-skills={project.skills.join(' ')}
      aria-labelledby={`project-${project.id}-title`}
      className="relative grid scroll-mt-28 overflow-hidden rounded-2xl border border-border bg-surface-elevated shadow-[0_-18px_50px_-20px_rgb(0_0_0/0.55)] lg:h-[min(46rem,calc(100svh-8rem))] lg:grid-cols-12"
    >
      <span aria-hidden className="absolute inset-x-0 top-0 z-10 h-1" style={{ backgroundColor: accent }} />
      <div className={`relative min-h-0 p-6 sm:p-8 lg:col-span-7 lg:overflow-y-auto lg:p-10 ${flip ? 'lg:order-2' : ''}`}>
        <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 label-mono text-faint">
          <span aria-hidden style={{ color: accent }}>▲</span>
          <span>
            {formatMonth(project.startDate)}
            {project.endDate ? ` – ${formatMonth(project.endDate)}` : ' →'}
          </span>
          <span aria-hidden className="h-px w-6 bg-border-strong" />
          <span>{status}</span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <h3 id={`project-${project.id}-title`} className="text-4xl tracking-tight sm:text-5xl" style={{ color: accent }}>
            {project.title}
          </h3>
          {project.flagship && (
            <span className="label-mono rounded-full border px-2.5 py-0.5" style={{ borderColor: accent, color: accent }}>
              ◆ Flagship
            </span>
          )}
        </div>
        <p className="label-mono mt-3 normal-case tracking-normal text-foreground">{project.tagline}</p>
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

        <div className="mt-6 space-y-4 border-t border-border pt-5">
          <p className="leading-relaxed text-foreground/90">{project.longDescription}</p>
          <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
            {project.techStack.map((tech) => (
              <li key={tech} className="label-mono border border-border px-2 py-1 normal-case tracking-normal text-muted">
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {project.results && project.results.length > 0 && (
          <div className="mt-6">
            <Readouts items={project.results} note={project.resultsNote} />
          </div>
        )}

        {(project.architecture || builds.length > 0) && (
          <div className="mt-6 divide-y divide-border border-y border-border">
            {project.architecture && (
              <Fold label="Route map" hint="architecture" accent={accent}>
                <div className="space-y-3">
                  <ArchitectureDiagram architecture={project.architecture} title={`${project.title} architecture`} accent={accent} />
                  {project.explainer && (
                    <a href={`#survey-${project.explainer}`} className="label-mono inline-block text-muted hover:text-foreground">
                      Walk through it step by step in the Deep survey <span aria-hidden>↓</span>
                    </a>
                  )}
                </div>
              </Fold>
            )}
            {builds.length > 0 && (
              <Fold label="Builds" hint={builds.map((b) => b.label).join(' · ')} accent={accent}>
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
              </Fold>
            )}
          </div>
        )}
      </div>

      <motion.div
        className={`relative h-64 min-h-0 sm:h-80 lg:col-span-5 lg:h-full ${flip ? 'lg:order-1' : ''}`}
        initial={motionOn ? 'hidden' : false}
        whileInView="shown"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* The screenshot "develops": wiped up from the bottom while it settles from a zoom. */}
        <motion.div
          className="absolute inset-0"
          variants={{
            hidden: { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.18 },
            shown: { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] } },
          }}
        >
          <Image
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            fill
            priority={priority}
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
          />
        </motion.div>
        <div aria-hidden className="absolute inset-0 ring-1 ring-inset ring-black/10" />
      </motion.div>
    </article>
  )
}
