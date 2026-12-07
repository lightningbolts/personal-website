import Link from 'next/link'
import type { Metadata } from 'next'
import { accentVar, featuredProjects, projects } from '@/data/projects'
import { ProjectsArchive } from '@/components/ProjectsArchive'
import { BigTitle } from '@/components/home/BigTitle'
import { Reveal } from '@/components/Reveal'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Every project Kairui Cheng has shipped, from Click and Kestrel to the first snake game.',
}

export default function ProjectsPage() {
  return (
    <div className="container mx-auto px-4 py-20 sm:px-6 sm:py-24">
      <p className="label-mono flex items-center gap-3 text-faint">
        <span className="text-accent">WPT 04</span>
        <span aria-hidden className="h-px w-8 bg-border-strong" />
        <span>Waypoints · archive</span>
      </p>
      <BigTitle as="h1" id="projects-title" lead="The field" emphasis="log." className="mt-6" />
      <p className="mt-6 max-w-2xl text-lg text-muted">
        {projects.length} projects, newest first. Featured work has a full survey on the home page.
      </p>

      <section aria-labelledby="featured-title" className="mt-14">
        <h2 id="featured-title" className="label-mono text-faint">Featured</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {featuredProjects.map((p, i) => (
            <Reveal as="li" key={p.id} delay={i * 0.07} y={30}>
              <Link
                href={`/projects/${p.id}`}
                className="block h-full rounded-xl border border-border bg-surface-elevated p-4 transition-all hover:-translate-y-1 hover:border-border-strong hover:shadow-lg"
                style={{ borderTop: `3px solid ${accentVar[p.accent ?? 'moss']}` }}
              >
                <span className="font-display text-xl font-semibold" style={{ color: accentVar[p.accent ?? 'moss'] }}>
                  {p.title}
                </span>
                <span className="label-mono mt-1 block normal-case tracking-normal text-muted">{p.tagline}</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      <section aria-labelledby="all-title" className="mt-16">
        <h2 id="all-title" className="label-mono mb-4 text-faint">Everything</h2>
        <ProjectsArchive projects={projects} />
      </section>
    </div>
  )
}
