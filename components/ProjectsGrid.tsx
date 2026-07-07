'use client'

import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { ProjectCard } from './ProjectCard'
import { projects } from '@/data/projects'

const ALL = 'All'

function getUniqueTechnologies(): string[] {
  const set = new Set<string>()
  for (const p of projects) {
    for (const t of p.techStack) {
      set.add(t)
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b))
}

export function ProjectsGrid() {
  const technologies = useMemo(() => getUniqueTechnologies(), [])
  const [selected, setSelected] = useState<string>(ALL)

  const filteredProjects = useMemo(() => {
    if (selected === ALL) return projects
    return projects.filter((p) => p.techStack.includes(selected))
  }, [selected])

  const pills = useMemo(() => [ALL, ...technologies], [technologies])

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-20 sm:px-6 sm:py-24 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-12 text-center sm:mb-16 lg:mb-20"
        >
          <h1 className="mb-4 font-serif text-3xl font-semibold tracking-tight text-foreground sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            Projects
          </h1>
          <p className="mx-auto max-w-3xl px-4 text-base leading-relaxed text-muted sm:text-lg lg:text-xl">
            A showcase of my technical work, from AI applications to full-stack systems!
          </p>
        </motion.div>

        <div className="mb-10 sm:mb-12">
          <p className="mb-3 text-center text-xs font-medium uppercase tracking-wider text-faint sm:text-left">
            Filter by technology
          </p>
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
            {pills.map((pill) => {
              const isActive = selected === pill
              return (
                <button
                  key={pill}
                  type="button"
                  onClick={() => setSelected(pill)}
                  className={`shrink-0 rounded border px-4 py-2 text-sm font-medium transition-colors sm:px-5 sm:py-2.5 sm:text-base ${
                    isActive
                      ? 'border-accent bg-accent text-on-accent'
                      : 'border-border bg-surface-elevated text-muted hover:border-border-strong hover:text-foreground'
                  }`}
                >
                  {pill}
                </button>
              )
            })}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <p className="text-center text-muted">
            No projects match this filter.
          </p>
        ) : (
          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                priority={index < 3}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
