import Link from 'next/link'
import { RidgeSeam } from '@/components/motion/RidgeSeam'
import { featuredProjects, projects } from '@/data/projects'
import { SectionHeader } from '@/components/home/SectionHeader'
import { CardDeck } from '@/components/home/CardDeck'

export function Waypoints() {
  const total = featuredProjects.length
  return (
    <section
      id="waypoints"
      data-waypoint="04"
      data-waypoint-name="Waypoints"
      data-tone="night"
      aria-labelledby="waypoints-title"
      className="relative scroll-mt-20 border-b border-border py-24 sm:py-32"
    >
      <RidgeSeam seed={3} />
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeader
          id="waypoints-title"
          waypoint="04"
          name="Waypoints"
          meta={`${String(total).padStart(2, '0')} logged`}
          lead="Selected"
          emphasis="work."
        />
        <CardDeck projects={featuredProjects} />
        <div className="mt-12 flex justify-end">
          <Link href="/projects" className="label-mono text-accent hover:text-accent-hover">
            Full archive ({projects.length}) →
          </Link>
        </div>
      </div>
    </section>
  )
}
