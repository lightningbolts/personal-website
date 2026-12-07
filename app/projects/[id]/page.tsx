import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { accentVar, categoryLabels, formatMonth, getProject, projects } from '@/data/projects'
import { getCaseStudy } from '@/data/caseStudies'
import { getExplainer } from '@/data/explainers'
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram'
import { Readouts } from '@/components/SurveyCard'
import { Explainer } from '@/components/explainers/Explainer'
import { Reveal } from '@/components/Reveal'
import { SplitReveal } from '@/components/motion/SplitReveal'
import { TopoUnderline } from '@/components/motion/TopoUnderline'

interface ProjectPageProps {
  params: Promise<{ id: string }>
}

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { id } = await params
  const project = getProject(id)
  if (!project) return {}
  return {
    title: project.title,
    description: project.description,
  }
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <h2 className="label-mono mb-4 text-faint">{children}</h2>
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params
  const project = getProject(id)
  if (!project) notFound()

  const accent = accentVar[project.accent ?? 'moss']
  const study = getCaseStudy(project.id)
  const explainer = project.explainer ? getExplainer(project.explainer) : undefined
  const predecessor = project.lineage ? getProject(project.lineage) : undefined
  const successor = projects.find((p) => p.lineage === project.id)

  return (
    <article className="container mx-auto px-4 py-16 sm:px-6 sm:py-20">
      <Link href="/projects" className="label-mono text-muted hover:text-foreground">
        ← All projects
      </Link>

      <header className="mt-8 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="label-mono text-faint">
            {categoryLabels[project.category]} · {formatMonth(project.startDate) || 'Undated'}
            {project.endDate ? ` – ${formatMonth(project.endDate)}` : project.startDate ? ' →' : ''}
            {study && ' · Case study'}
          </p>
          <h1 className="mt-4 text-6xl font-extrabold leading-[0.9] tracking-tighter sm:text-7xl lg:text-8xl" style={{ color: accent }}>
            <SplitReveal text={project.title} onMount stagger={0.03} />
          </h1>
          <div style={{ color: accent }}>
            <TopoUnderline className="mt-4 h-6 w-[min(100%,28rem)]" />
          </div>
          <p className="label-mono mt-3 normal-case tracking-normal text-foreground">{project.tagline}</p>
          {project.role && <p className="label-mono mt-1 text-muted">{project.role}</p>}
          <p className="mt-6 text-lg leading-relaxed text-muted">{project.longDescription}</p>
          {(predecessor || successor) && (
            <p className="label-mono mt-4 text-muted">
              {predecessor && (
                <>
                  v1{' '}
                  <Link href={`/projects/${predecessor.id}`} className="underline underline-offset-4 hover:text-foreground">
                    {predecessor.title}
                  </Link>{' '}
                  → v2 {project.title}
                </>
              )}
              {successor && (
                <>
                  Succeeded by{' '}
                  <Link href={`/projects/${successor.id}`} className="underline underline-offset-4 hover:text-foreground">
                    {successor.title}
                  </Link>
                </>
              )}
            </p>
          )}
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="label-mono text-muted underline underline-offset-4 hover:text-foreground">
                Source ↗<span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="label-mono text-muted underline underline-offset-4 hover:text-foreground">
                Live ↗<span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            {project.builds?.map((b) =>
              b.repo ? (
                <a key={b.platform} href={b.repo} target="_blank" rel="noopener noreferrer" className="label-mono text-muted underline underline-offset-4 hover:text-foreground">
                  {b.label} source ↗<span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null,
            )}
          </div>
        </div>
        <div className="lg:col-span-5">
          <Reveal y={40} delay={0.2} className="crop-marks">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-panel">
              <Image src={project.image} alt={`Screenshot of ${project.title}`} fill priority sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </header>

      <div className="mt-16 space-y-16">
        {study && (
          <section aria-labelledby="problem">
          <Reveal y={30}>
            <SectionLabel>
              <span id="problem">01 · Problem</span>
            </SectionLabel>
            <p className="max-w-3xl text-xl leading-relaxed">{study.problem}</p>
          </Reveal>
          </section>
        )}

        {study && study.constraints.length > 0 && (
          <section aria-labelledby="constraints">
          <Reveal y={30}>
            <SectionLabel>
              <span id="constraints">02 · Constraints</span>
            </SectionLabel>
            <ul className="max-w-3xl space-y-3">
              {study.constraints.map((c) => (
                <li key={c} className="flex gap-3 leading-relaxed">
                  <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0" style={{ backgroundColor: accent }} />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
          </section>
        )}

        {project.architecture && (
          <section aria-labelledby="architecture">
          <Reveal y={30}>
            <SectionLabel>
              <span id="architecture">{study ? '03 · ' : ''}Architecture</span>
            </SectionLabel>
            <div className="border border-border bg-surface-elevated p-4 sm:p-8">
              <ArchitectureDiagram architecture={project.architecture} title={`${project.title} architecture`} accent={accent} />
            </div>
          </Reveal>
          </section>
        )}

        {study && study.decisions.length > 0 && (
          <section aria-labelledby="decisions">
          <Reveal y={30}>
            <SectionLabel>
              <span id="decisions">04 · Key decisions</span>
            </SectionLabel>
            <ol className="grid gap-6 md:grid-cols-2">
              {study.decisions.map((d, i) => (
                <Reveal as="li" key={d.title} delay={i * 0.08}>
                  <div className="h-full border-l-2 pl-5" style={{ borderColor: accent }}>
                  <p className="label-mono" style={{ color: accent }}>
                    Decision {i + 1}
                  </p>
                  <h3 className="mt-1 text-2xl tracking-tight">{d.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">
                    <span className="label-mono mr-2 text-faint">Why</span>
                    {d.why}
                  </p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </Reveal>
          </section>
        )}

        {project.results && project.results.length > 0 && (
          <section aria-labelledby="results">
          <Reveal y={30}>
            <SectionLabel>
              <span id="results">{study ? '05 · ' : ''}Results</span>
            </SectionLabel>
            <Readouts items={project.results} note={project.resultsNote} />
          </Reveal>
          </section>
        )}

        {study && study.differently.length > 0 && (
          <section aria-labelledby="differently">
          <Reveal y={30}>
            <SectionLabel>
              <span id="differently">06 · What I’d do differently</span>
            </SectionLabel>
            <ul className="max-w-3xl space-y-3">
              {study.differently.map((d) => (
                <li key={d} className="leading-relaxed">{d}</li>
              ))}
            </ul>
          </Reveal>
          </section>
        )}

        {project.builds && (
          <section aria-labelledby="builds">
          <Reveal y={30}>
            <SectionLabel>
              <span id="builds">Builds</span>
            </SectionLabel>
            <div className="grid gap-6 md:grid-cols-3">
              {project.builds.map((b) => (
                <div key={b.platform} className="border border-border bg-surface-elevated p-5">
                  <h3 className="text-2xl tracking-tight">{b.label}</h3>
                  <p className="label-mono mt-2 text-muted">{b.techStack.join(' · ')}</p>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed">
                    {b.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
          </section>
        )}

        {explainer && (
          <section aria-labelledby="walkthrough" className="border-t border-border pt-16">
          <Reveal y={30}>
            <SectionLabel>
              <span id="walkthrough">Walkthrough</span>
            </SectionLabel>
            <Explainer explainer={explainer} showCaseStudyLink={false} />
          </Reveal>
          </section>
        )}

        <section aria-labelledby="stack">
          <Reveal y={30}>
          <SectionLabel>
            <span id="stack">Stack</span>
          </SectionLabel>
          <ul className="flex flex-wrap gap-2">
            {project.techStack.map((t) => (
              <li key={t} className="label-mono border border-border px-2 py-1 normal-case tracking-normal text-muted">
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
          </section>
      </div>
    </article>
  )
}
