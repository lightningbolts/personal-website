'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import type { Project } from '@/data/projects'

interface ProjectCardProps {
  project: Project
  index: number
  priority?: boolean
}

export function ProjectCard({ project, index, priority }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group rounded border border-border bg-surface-elevated transition-colors hover:border-border-strong"
    >
      <div className="relative h-48 overflow-hidden border-b border-border bg-panel sm:h-56 lg:h-64">
        <Image
          src={project.image}
          alt={project.title}
          fill
          priority={priority}
          className="object-cover transition-opacity duration-300 group-hover:opacity-90"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      <div className="p-5 sm:p-6 lg:p-8">
        <h3 className="mb-2 font-serif text-lg font-semibold text-foreground sm:mb-3 sm:text-xl lg:text-2xl">
          {project.title}
        </h3>
        <p className="mb-4 text-sm leading-relaxed text-muted sm:mb-6 sm:text-base">
          {project.description}
        </p>

        <div className="mb-4 flex flex-wrap gap-1.5 sm:mb-6 sm:gap-2">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded border border-border bg-panel px-2.5 py-1 text-xs font-medium text-muted sm:px-3 sm:py-1"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="rounded border border-border bg-panel px-2.5 py-1 text-xs font-medium text-faint sm:px-3 sm:py-1">
              +{project.techStack.length - 4} more
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-4 sm:gap-6">
          {project.github && (
            <Link
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-accent sm:text-sm"
            >
              <span>GitHub</span>
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          )}
          {project.demo && (
            <Link
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-accent sm:text-sm"
            >
              <span>Live Demo</span>
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  )
}
