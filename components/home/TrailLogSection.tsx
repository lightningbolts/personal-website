import { experience } from '@/data/experience'
import { RidgeSeam } from '@/components/motion/RidgeSeam'
import { SectionHeader } from '@/components/home/SectionHeader'
import { TrailLog } from '@/components/home/TrailLog'

export function TrailLogSection() {
  return (
    <section
      id="trail-log"
      data-waypoint="03"
      data-tone="paper"
      data-waypoint-name="Trail log"
      aria-labelledby="trail-log-title"
      className="relative scroll-mt-20 border-b border-border py-24 sm:py-32"
    >
      <RidgeSeam seed={2} />
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeader
          id="trail-log-title"
          waypoint="03"
          name="Trail log"
          meta={`${experience.length} stops`}
          lead="Where I've"
          emphasis="been."
        />
        <TrailLog roles={experience} />
      </div>
    </section>
  )
}
