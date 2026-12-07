'use client'

import { motion } from 'framer-motion'
import type { Skill, SkillEvidence } from '@/data/skills'
import { duration, ease } from '@/lib/motion'

interface SkillsPanelProps {
  rows: { skill: Skill; evidence: SkillEvidence[] }[]
}

const LEVEL_WORDS = ['', 'basic', 'working', 'solid', 'strong', 'expert']
const SYMBOLS = ['◆', '●', '■', '▲', '◇', '○', '□', '△', '✕', '+']

// Hovering or focusing a legend entry "pings" the matching entries elsewhere on the page.
function ping(skillKey: string | null) {
  document.querySelectorAll('.skill-ping').forEach((el) => el.classList.remove('skill-ping'))
  if (!skillKey) return
  document.querySelectorAll(`[data-skills~="${skillKey}"]`).forEach((el) => el.classList.add('skill-ping'))
}

// Skills drawn as a map legend: a symbol, a signal strength, and how many stops on the
// trail use it. The legend lights up those stops instead of listing them.
export function SkillsPanel({ rows }: SkillsPanelProps) {
  return (
    <figure className="rounded-xl border border-border bg-surface-elevated">
      <figcaption className="label-mono flex items-center justify-between gap-4 border-b border-border px-4 py-3 text-faint">
        <span>Legend</span>
        <span className="normal-case tracking-normal">hover to light up the map</span>
      </figcaption>
      <ul className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2">
        {rows.map(({ skill, evidence }, i) => (
          <li key={skill.key} className="bg-surface-elevated">
            <button
              type="button"
              onMouseEnter={() => ping(skill.key)}
              onMouseLeave={() => ping(null)}
              onFocus={() => ping(skill.key)}
              onBlur={() => ping(null)}
              onClick={() => document.querySelector(`[data-skills~="${skill.key}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
              className="flex h-full w-full items-start gap-3 px-4 py-3.5 text-left transition-colors hover:bg-panel focus-visible:bg-panel"
            >
              <span aria-hidden className="mt-0.5 w-4 shrink-0 text-center font-mono text-accent">
                {SYMBOLS[i % SYMBOLS.length]}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-foreground">{skill.label}</span>
                <span className="mt-1.5 flex items-center gap-3">
                  <span className="flex items-end gap-0.5" role="img" aria-label={`${LEVEL_WORDS[skill.level]}, level ${skill.level} of 5`}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <motion.span
                        key={n}
                        className={`w-1 ${n <= skill.level ? 'bg-accent' : 'bg-border'}`}
                        style={{ height: `${4 + n * 2}px`, originY: 1 }}
                        initial={{ scaleY: n <= skill.level ? 0 : 1 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: duration.fast, ease, delay: i * 0.03 + n * 0.05 }}
                      />
                    ))}
                  </span>
                  <span className="label-mono text-faint">
                    {evidence.length} {evidence.length === 1 ? 'stop' : 'stops'}
                  </span>
                </span>
                <span className="sr-only">Used in: {evidence.map((e) => e.label).join(', ')}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </figure>
  )
}
