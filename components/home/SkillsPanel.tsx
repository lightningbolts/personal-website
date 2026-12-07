'use client'

import { motion } from 'framer-motion'
import type { Skill, SkillEvidence } from '@/data/skills'
import { duration, ease } from '@/lib/motion'

interface SkillsPanelProps {
  rows: { skill: Skill; evidence: SkillEvidence[] }[]
}

const LEVEL_WORDS = ['', 'basic', 'working', 'solid', 'strong', 'expert']

function hrefFor(e: SkillEvidence) {
  if (e.kind === 'role') return `#role-${e.id}`
  return e.featured ? `#project-${e.id}` : `/projects/${e.id}`
}

// Hovering a row "pings" the matching entries elsewhere on the page.
function ping(skillKey: string | null) {
  document.querySelectorAll('.skill-ping').forEach((el) => el.classList.remove('skill-ping'))
  if (!skillKey) return
  document.querySelectorAll(`[data-skills~="${skillKey}"]`).forEach((el) => el.classList.add('skill-ping'))
}

export function SkillsPanel({ rows }: SkillsPanelProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-surface-elevated">
      <table className="w-full min-w-[34rem] border-collapse text-left">
        <caption className="label-mono border-b border-border px-4 py-3 text-left text-faint">
          Instrument panel · skills and where they show up
        </caption>
        <thead>
          <tr className="label-mono text-faint">
            <th scope="col" className="px-4 py-2 font-normal">Skill</th>
            <th scope="col" className="px-4 py-2 font-normal">Signal</th>
            <th scope="col" className="px-4 py-2 font-normal">Seen in</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ skill, evidence }, rowIndex) => (
            <tr
              key={skill.key}
              onMouseEnter={() => ping(skill.key)}
              onMouseLeave={() => ping(null)}
              onFocus={() => ping(skill.key)}
              onBlur={() => ping(null)}
              className="border-t border-border transition-colors hover:bg-panel"
            >
              <th scope="row" className="px-4 py-3 text-sm font-medium text-foreground">
                {skill.label}
              </th>
              <td className="px-4 py-3">
                <span className="flex gap-1" role="img" aria-label={`${LEVEL_WORDS[skill.level]}, level ${skill.level} of 5`}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <motion.span
                      key={n}
                      className={`h-3 w-1.5 ${n <= skill.level ? 'bg-accent' : 'bg-border'}`}
                      initial={{ scaleY: n <= skill.level ? 0 : 1 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      style={{ originY: 1 }}
                      transition={{ duration: duration.fast, ease, delay: rowIndex * 0.04 + n * 0.05 }}
                    />
                  ))}
                </span>
              </td>
              <td className="px-4 py-3 text-sm">
                <ul className="flex flex-wrap gap-x-3 gap-y-1">
                  {evidence.map((e) => (
                    <li key={`${e.kind}-${e.id}`}>
                      <a href={hrefFor(e)} className="text-muted underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-current">
                        {e.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
