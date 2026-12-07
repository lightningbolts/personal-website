import Link from 'next/link'
import type { Metadata } from 'next'
import { siteConfig } from '@/config/site'
import { education, experience } from '@/data/experience'
import { featuredProjects, formatMonth } from '@/data/projects'
import { skills } from '@/data/skills'
import { PrintButton } from '@/components/PrintButton'

export const metadata: Metadata = {
  title: 'Résumé',
  description: 'Résumé of Kairui Cheng: education, experience, projects, and skills.',
}

// Built from data/ so it never drifts from the rest of the site.
// Contact details are limited to email and public profiles: never add a phone number.

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="label-mono mb-4 border-b border-border pb-2 text-faint print:mb-2">{children}</h2>
}

function period(start?: string, end?: string) {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : 'Present'}`
}

export default function ResumePage() {
  const email = siteConfig.author.email
  return (
    <div className="container mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 print:max-w-none print:p-0 print:text-[10.5pt]">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <p className="label-mono flex items-center gap-3 text-faint">
          <span className="text-accent">KC-01</span>
          <span aria-hidden className="h-px w-8 bg-border-strong" />
          <span>Résumé · web edition</span>
        </p>
        <PrintButton className="label-mono border border-border px-3 py-1.5 text-muted transition-colors hover:border-border-strong hover:text-foreground" />
      </div>

      <header>
        <h1 className="text-5xl tracking-tight sm:text-6xl print:text-4xl">{siteConfig.name}</h1>
        <p className="label-mono mt-3 flex flex-wrap gap-x-4 gap-y-1 normal-case tracking-normal text-muted">
          <span>{siteConfig.location}</span>
          <a href={`mailto:${email}`} className="hover:text-foreground">{email}</a>
          <a href={siteConfig.links.github} className="hover:text-foreground">github.com/lightningbolts</a>
          <a href={siteConfig.links.linkedin} className="hover:text-foreground">linkedin.com/in/kairui-cheng</a>
          <a href={siteConfig.url} className="hover:text-foreground">{siteConfig.url.replace('https://', '')}</a>
        </p>
      </header>

      <section aria-labelledby="r-education" className="mt-10 print:mt-6">
        <Heading><span id="r-education">Education</span></Heading>
        <ul className="space-y-4 print:space-y-2">
          {education.map((e) => (
            <li key={e.institution} className="grid gap-1 sm:grid-cols-[1fr_auto] sm:gap-6">
              <div>
                <p className="font-display text-xl font-semibold print:text-base">{e.institution}</p>
                <p>{e.degree}</p>
                {e.details && <p className="text-muted">{e.details}</p>}
              </div>
              <p className="label-mono text-faint sm:text-right">
                {e.period}
                <br />
                {e.location}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="r-experience" className="mt-10 print:mt-6">
        <Heading><span id="r-experience">Experience</span></Heading>
        <ul className="space-y-6 print:space-y-3">
          {experience.map((r) => (
            <li key={r.id} className="break-inside-avoid">
              <div className="grid gap-1 sm:grid-cols-[1fr_auto] sm:gap-6">
                <p>
                  <span className="font-display text-xl font-semibold print:text-base">{r.org}</span>
                  <span className="text-muted"> · {r.title}</span>
                </p>
                <p className="label-mono text-faint sm:text-right">{period(r.startDate, r.endDate)} · {r.location}</p>
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-5 leading-relaxed marker:text-faint">
                {r.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="r-projects" className="mt-10 print:mt-6">
        <Heading><span id="r-projects">Selected projects</span></Heading>
        <ul className="space-y-5 print:space-y-2">
          {featuredProjects.map((p) => (
            <li key={p.id} className="break-inside-avoid">
              <div className="grid gap-1 sm:grid-cols-[1fr_auto] sm:gap-6">
                <p>
                  <Link href={`/projects/${p.id}`} className="font-display text-xl font-semibold hover:text-accent print:text-base">
                    {p.title}
                  </Link>
                  <span className="text-muted"> · {p.tagline}</span>
                </p>
                <p className="label-mono text-faint sm:text-right">{p.startDate ? period(p.startDate, p.endDate) : ''}</p>
              </div>
              <p className="mt-1 leading-relaxed">{p.description}</p>
              <p className="label-mono mt-1 normal-case tracking-normal text-faint">{p.techStack.slice(0, 6).join(' · ')}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="r-skills" className="mt-10 print:mt-6">
        <Heading><span id="r-skills">Skills</span></Heading>
        <p className="leading-relaxed">{skills.map((s) => s.label).join(' · ')}</p>
      </section>
    </div>
  )
}
