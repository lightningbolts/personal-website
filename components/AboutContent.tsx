import Link from 'next/link'
import { education, experience } from '@/data/experience'
import { formatMonth } from '@/data/projects'
import { Reveal } from '@/components/Reveal'
import { BigTitle } from '@/components/home/BigTitle'
import { DrawLine } from '@/components/motion/DrawLine'

interface FieldGuideEntry {
  title: string
  body: string
  mark: string
}

const fieldGuide: FieldGuideEntry[] = [
  {
    title: 'Trails & running',
    body: 'Easy miles on the road and track, and PNW trails whenever the forecast looks forgiving.',
    mark: '▲',
  },
  {
    title: 'Alto saxophone',
    body: 'Jazz improvisation and ensemble playing. I led Student Music Initiatives, a 100-volunteer group that raised $10,000+ through benefit concerts.',
    mark: '♪',
  },
  {
    title: 'Baseball',
    body: 'Mariners fan, sabermetrics nerd, and the reason Where’s That Baseball exists.',
    mark: '◆',
  },
  {
    title: 'AI & applied math',
    body: 'Machine learning, Markov decision processes, optimization, and linear algebra, plus building the RL environments that test AI agents.',
    mark: '∑',
  },
]

const routesPlanned = [
  'Travel to all seven continents',
  'Build human-centered systems that make people more creative and productive',
  'Perform an alto saxophone concerto live with a full orchestra',
  'Attend a Mariners World Series game in person',
  'Ship scalable software that solves real-world problems',
  'Learn Chinese and German to fluency',
  'Keep meeting people who share these passions',
]

export function AboutContent() {
  return (
    <div className="container mx-auto px-4 py-20 sm:px-6 sm:py-24">
      <Reveal>
        <p className="label-mono flex items-center gap-3 text-faint">
          <span className="text-accent">WPT 02</span>
          <span aria-hidden className="h-px w-8 bg-border-strong" />
          <span>Readings · full story</span>
        </p>
        <BigTitle as="h1" id="about-title" lead="The full" emphasis="story." className="mt-6" />
        <div className="mt-8 max-w-3xl space-y-5 text-lg leading-relaxed text-muted sm:text-xl">
          <p>
            I&apos;m a Computer Science and Applied Mathematics student at the University of
            Washington, in the Interdisciplinary Honors Program. I like technology that makes a
            difference in the physical world: apps that bring people together in person, tools for
            3D printers, and systems that keep track of what governments are doing.
          </p>
          <p>
            Away from the keyboard I follow baseball closely, log miles on the road and track, and
            hike PNW trails whenever the forecast looks forgiving.
          </p>
        </div>
      </Reveal>

      <section aria-labelledby="education-title" className="mt-20">
        <h2 id="education-title" className="label-mono mb-6 text-faint">Education</h2>
        <ol className="relative ml-2 space-y-10 pl-8">
          <DrawLine axis="y" className="absolute bottom-0 left-0 top-0 block w-px bg-accent" />
          {education.map((edu) => (
            <Reveal as="li" key={edu.institution} className="relative">
              <span aria-hidden className="absolute -left-[38px] top-2 h-[11px] w-[11px] rounded-full border-2 border-accent bg-background" />
              <p className="label-mono text-accent">{edu.period}</p>
              <h3 className="mt-1 text-3xl tracking-tight">{edu.institution}</h3>
              <p className="mt-2 text-lg">{edu.degree}</p>
              {edu.details && <p className="mt-1 text-muted">{edu.details}</p>}
              <p className="label-mono mt-2 text-faint">{edu.location}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section aria-labelledby="experience-title" className="mt-20">
        <h2 id="experience-title" className="label-mono mb-6 text-faint">Experience</h2>
        <ul className="divide-y divide-border border-y border-border">
          {experience.map((role) => (
            <Reveal as="li" key={role.id} x={40} y={0} className="grid gap-1 py-4 sm:grid-cols-12 sm:gap-6">
              <span className="label-mono text-faint sm:col-span-3">
                {formatMonth(role.startDate)} – {role.endDate ? formatMonth(role.endDate) : 'Present'}
              </span>
              <span className="font-display text-xl font-semibold sm:col-span-5">{role.org}</span>
              <span className="text-muted sm:col-span-4">{role.title}</span>
            </Reveal>
          ))}
        </ul>
        <Link href="/#trail-log" className="label-mono mt-4 inline-block text-accent hover:text-accent-hover">
          Details in the trail log →
        </Link>
      </section>

      <section aria-labelledby="guide-title" className="mt-20">
        <h2 id="guide-title" className="label-mono mb-6 text-faint">Field guide · off the keyboard</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {fieldGuide.map((entry, i) => (
            <Reveal key={entry.title} delay={i * 0.05} className="relative overflow-hidden border border-border bg-surface-elevated p-6">
              <div aria-hidden className="contour-texture contour-texture-layer" />
              <span aria-hidden className="relative block font-mono text-2xl text-accent">
                {entry.mark}
              </span>
              <h3 className="relative mt-4 text-2xl tracking-tight">{entry.title}</h3>
              <p className="relative mt-2 leading-relaxed text-muted">{entry.body}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-sm text-faint">Also: science fiction, creative coding, and generative art.</p>
      </section>

      <section aria-labelledby="summit-title" className="mt-20">
        <h2 id="summit-title" className="label-mono mb-6 text-faint">Summit log · routes planned</h2>
        <ul className="grid gap-x-10 gap-y-3 md:grid-cols-2">
          {routesPlanned.map((goal, i) => (
            <Reveal as="li" key={goal} delay={(i % 2) * 0.08 + Math.floor(i / 2) * 0.06} className="flex items-start gap-3 border-b border-border pb-3">
              <span aria-hidden className="mt-1 inline-block h-4 w-4 shrink-0 border border-border-strong" />
              <span className="leading-relaxed">{goal}</span>
            </Reveal>
          ))}
        </ul>
      </section>
    </div>
  )
}
