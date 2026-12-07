'use client'

import { motion, useScroll } from 'framer-motion'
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

  return (
    <ol ref={ref} className="relative ml-2 space-y-14 sm:ml-4">
      <span aria-hidden className="absolute bottom-0 left-0 top-2 w-px bg-border" />
      <motion.span
        aria-hidden
        className="absolute bottom-0 left-0 top-2 w-px origin-top bg-accent"
        style={{ scaleY: scrollYProgress }}
      />
      {roles.map((role) => {
        const current = !role.endDate
        return (
          <li key={role.id} id={`role-${role.id}`} data-skills={role.skills.join(' ')} className="relative scroll-mt-28 pl-8 sm:pl-12">
            <span
              aria-hidden
              className={`absolute -left-[5px] top-2 block h-[11px] w-[11px] rounded-full border-2 border-accent bg-background ${current ? 'beacon text-accent' : ''}`}
            />
            <Reveal>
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
