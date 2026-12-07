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
          lead="Marked on the"
          emphasis="map."
        />
        <p className="-mt-6 mb-12 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-muted sm:-mt-10">
          <span>
            {total} featured here, {projects.length} in all.
          </span>
          <Link href="/projects" className="text-accent underline underline-offset-4 hover:text-accent-hover">
            Browse every project →
          </Link>
        </p>
        <CardDeck projects={featuredProjects} />
        <div className="mt-12 flex justify-center sm:justify-end">
          <Link
            href="/projects"
            className="label-mono inline-flex items-center gap-2 border border-accent px-5 py-3 text-accent transition-colors hover:bg-accent hover:text-on-accent"
          >
            See all {projects.length} projects →
          </Link>
        </div>
      </div>
    </section>
  )
}
