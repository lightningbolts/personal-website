import Link from 'next/link'
import { RidgeSeam } from '@/components/motion/RidgeSeam'
import { ScrubText } from '@/components/motion/ScrubText'
import { evidenceFor, skills } from '@/data/skills'
import { Reveal } from '@/components/Reveal'
import { SectionHeader } from '@/components/home/SectionHeader'
import { SkillsPanel } from '@/components/home/SkillsPanel'

export function Readings() {
  const rows = skills.map((skill) => ({ skill, evidence: evidenceFor(skill.key) }))

  return (
    <section
      id="readings"
      data-waypoint="02"
      data-tone="glacier"
      data-waypoint-name="Readings"
      aria-labelledby="readings-title"
      className="relative scroll-mt-20 border-b border-border py-24 sm:py-32"
    >
      <RidgeSeam seed={1} />
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeader id="readings-title" waypoint="02" name="Field readings" lead="Follow the" emphasis="signal." />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <ScrubText
              className="text-xl leading-relaxed text-foreground lg:text-[1.35rem]"
              text="I’m a Computer Science and Applied Math student at the University of Washington. Most of what I build starts with a question about the physical world: are these two phones really in the same room? What did the legislature just do? Where is that baseball going to land?"
            />
            <ScrubText
              className="text-xl leading-relaxed text-foreground lg:text-[1.35rem]"
              text="Right now that means leading engineering at Click, researching multi-axis 3D printing at the UbiComp Lab, and building RL environments that test frontier AI agents at Synthia. Off the keyboard: PNW trails and alto sax."
            />
            <Link href="/about" className="label-mono inline-block text-accent hover:text-accent-hover">
              Full story →
            </Link>
          </div>

          <Reveal className="min-w-0 lg:col-span-7" delay={0.1}>
            <SkillsPanel rows={rows} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
