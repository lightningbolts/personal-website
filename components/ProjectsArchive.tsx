'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import type { Project, ProjectCategory } from '@/data/projects'
import { categoryLabels, formatMonth } from '@/data/projects'

interface ProjectsArchiveProps {
  projects: Project[]
}

type SortDir = 'desc' | 'asc'
const ALL = 'all'

export function ProjectsArchive({ projects }: ProjectsArchiveProps) {
  const [category, setCategory] = useState<ProjectCategory | typeof ALL>(ALL)
  const [sort, setSort] = useState<SortDir>('desc')

  const categories = useMemo(
    () => (Object.keys(categoryLabels) as ProjectCategory[]).filter((c) => projects.some((p) => p.category === c)),
    [projects],
  )

  const rows = useMemo(() => {
    const filtered = category === ALL ? projects : projects.filter((p) => p.category === category)
    return [...filtered].sort((a, b) => {
      const cmp = (a.startDate ?? '0000').localeCompare(b.startDate ?? '0000')
      return sort === 'desc' ? -cmp : cmp
    })
  }, [projects, category, sort])

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
        {[ALL, ...categories].map((c) => {
          const active = category === c
          const count = c === ALL ? projects.length : projects.filter((p) => p.category === c).length
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(c as ProjectCategory | typeof ALL)}
              className={`label-mono border px-3 py-1.5 transition-colors ${
                active ? 'border-accent bg-accent text-on-accent' : 'border-border text-muted hover:border-border-strong hover:text-foreground'
              }`}
            >
              {c === ALL ? 'All' : categoryLabels[c as ProjectCategory]} <span className="opacity-70">{count}</span>
            </button>
          )
        })}
      </div>

      <div className="overflow-x-auto border border-border bg-surface-elevated">
        <table className="w-full min-w-[40rem] border-collapse text-left">
          <caption className="sr-only">All projects, {rows.length} shown</caption>
          <thead>
            <tr className="label-mono border-b border-border text-faint">
              <th scope="col" className="px-4 py-3 font-normal" aria-sort={sort === 'desc' ? 'descending' : 'ascending'}>
                <button type="button" onClick={() => setSort(sort === 'desc' ? 'asc' : 'desc')} className="label-mono hover:text-foreground">
                  Date {sort === 'desc' ? '↓' : '↑'}
                </button>
              </th>
              <th scope="col" className="px-4 py-3 font-normal">Project</th>
              <th scope="col" className="px-4 py-3 font-normal">Category</th>
              <th scope="col" className="hidden px-4 py-3 font-normal md:table-cell">Stack</th>
              <th scope="col" className="px-4 py-3 font-normal">Links</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.id} className="border-t border-border align-top transition-colors hover:bg-panel">
                <td className="label-mono whitespace-nowrap px-4 py-4 text-faint">{formatMonth(p.startDate) || '—'}</td>
                <th scope="row" className="px-4 py-4 font-normal">
                  <Link href={`/projects/${p.id}`} className="font-display text-lg font-semibold text-foreground hover:text-accent">
                    {p.title}
                  </Link>
                  {p.featured && <span className="label-mono ml-2 text-accent">◆</span>}
                  <p className="mt-1 text-sm text-muted">{p.description}</p>
                </th>
                <td className="label-mono whitespace-nowrap px-4 py-4 text-muted">{categoryLabels[p.category]}</td>
                <td className="hidden px-4 py-4 text-sm text-muted md:table-cell">{p.techStack.slice(0, 4).join(' · ')}</td>
                <td className="whitespace-nowrap px-4 py-4">
                  <div className="flex flex-col gap-1">
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className="label-mono text-muted hover:text-foreground">
                        Source ↗<span className="sr-only"> for {p.title} (opens in a new tab)</span>
                      </a>
                    )}
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noopener noreferrer" className="label-mono text-muted hover:text-foreground">
                        Live ↗<span className="sr-only"> for {p.title} (opens in a new tab)</span>
                      </a>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
