'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import type { Role } from '@/data/experience'
import { formatMonth, getProject } from '@/data/projects'
import { Readouts } from '@/components/SurveyCard'
import { Reveal } from '@/components/Reveal'

interface TrailLogProps {
  roles: Role[]
}

// Experience drawn as a trail: the line fills in as you scroll, and each role is a waypoint.
export function TrailLog({ roles }: TrailLogProps) {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const hikerTop = useTransform(scrollYProgress, (v) => `calc(0.5rem + ${(v * 100).toFixed(2)}% - ${(v * 0.5).toFixed(3)}rem)`)

  return (
    <ol ref={ref} className="relative ml-2 space-y-14 sm:ml-4">
      <span aria-hidden className="absolute bottom-0 left-0 top-2 w-px bg-border" />
      <motion.span
        aria-hidden
        className="absolute bottom-0 left-0 top-2 w-px origin-top bg-accent"
        style={{ scaleY: scrollYProgress }}
      />
      {/* The hiker: rides the tip of the drawn trail */}
      <motion.span
        aria-hidden
        className="absolute left-0 z-10 -translate-x-1/2 -translate-y-1/2"
        style={{ top: hikerTop }}
      >
        <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-accent text-[11px] text-on-accent shadow-[0_0_0_6px_var(--background)]">
          ▲
          <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-30" />
        </span>
      </motion.span>
      {roles.map((role) => {
        const current = !role.endDate
        return (
          <li key={role.id} id={`role-${role.id}`} data-skills={role.skills.join(' ')} className="relative scroll-mt-28 pl-8 sm:pl-12">
            <span
              aria-hidden
              className={`absolute -left-[5px] top-2 block h-[11px] w-[11px] rounded-full border-2 border-accent bg-background ${current ? 'beacon text-accent' : ''}`}
            />
            <Reveal x={48} y={0}>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-4">
                  <p className="label-mono text-accent">
                    {formatMonth(role.startDate)} – {role.endDate ? formatMonth(role.endDate) : 'Present'}
                  </p>
                  <h3 className="mt-2 text-2xl tracking-tight sm:text-3xl">{role.org}</h3>
                  <p className="label-mono mt-2 text-muted">{role.title}</p>
                  <p className="label-mono mt-1 text-faint">{role.location}</p>
                  {current && <p className="label-mono mt-3 text-accent">● Active</p>}
                </div>
                <div className="space-y-4 lg:col-span-8">
                  <ul className="space-y-3">
                    {role.bullets.map((b) => (
                      <li key={b} className="flex gap-3 leading-relaxed text-foreground/90">
                        <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0 bg-accent" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  {role.readouts && <Readouts items={role.readouts} />}
                  {role.relatedProjects && role.relatedProjects.length > 0 && (
                    <p className="label-mono text-muted">
                      Related:{' '}
                      {role.relatedProjects.map((id, i) => (
                        <span key={id}>
                          {i > 0 && ' · '}
                          <a href={getProject(id)?.featured ? `#project-${id}` : `/projects/${id}`} className="underline underline-offset-4 hover:text-foreground">
                            {getProject(id)?.title ?? id}
                          </a>
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              </div>
            </Reveal>
          </li>
        )
      })}
    </ol>
  )
}
