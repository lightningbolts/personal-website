import Link from 'next/link'
import { featuredProjects, projects } from '@/data/projects'
import { SectionHeader } from '@/components/home/SectionHeader'
import { SurveyCard } from '@/components/SurveyCard'
import { Reveal } from '@/components/Reveal'

export function Waypoints() {
  const total = featuredProjects.length
  return (
    <section
      id="waypoints"
      data-waypoint="04"
      data-waypoint-name="Waypoints"
      data-tone="mist"
      aria-labelledby="waypoints-title"
      className="scroll-mt-20 border-b border-border py-24 sm:py-32"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeader
          id="waypoints-title"
          waypoint="04"
          name="Waypoints"
          meta={`${String(total).padStart(2, '0')} logged`}
          lead="Selected"
          emphasis="work."
        />
        <div className="space-y-10 lg:space-y-14">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.id}>
              <SurveyCard project={project} index={index} total={total} flip={index % 2 === 1} priority={index === 0} />
            </Reveal>
          ))}
        </div>
        <div className="mt-12 flex justify-end">
          <Link href="/projects" className="label-mono text-accent hover:text-accent-hover">
            Full archive ({projects.length}) →
          </Link>
        </div>
      </div>
    </section>
  )
}
