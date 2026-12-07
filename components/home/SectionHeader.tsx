import { Reveal } from '@/components/Reveal'

interface SectionHeaderProps {
  waypoint: string
  name: string
  meta?: string
  /** Plain part of the heading */
  lead: string
  /** Italic, accent-colored part of the heading */
  emphasis: string
  id: string
  align?: 'left' | 'right'
}

export function SectionHeader({ waypoint, name, meta, lead, emphasis, id, align = 'left' }: SectionHeaderProps) {
  return (
    <Reveal className={`mb-12 sm:mb-16 ${align === 'right' ? 'text-right' : ''}`}>
      <p className="label-mono flex flex-wrap items-center gap-x-3 gap-y-1 text-faint" style={align === 'right' ? { justifyContent: 'flex-end' } : undefined}>
        <span className="text-accent">WPT {waypoint}</span>
        <span aria-hidden className="h-px w-8 bg-border-strong" />
        <span>{name}</span>
        {meta && (
          <>
            <span aria-hidden>·</span>
            <span>{meta}</span>
          </>
        )}
      </p>
      <h2 id={id} className="mt-6">
        <span className="block text-2xl font-medium tracking-tight text-muted sm:text-3xl lg:text-4xl">{lead}</span>
        <span className="display-xl mt-1 block text-accent">{emphasis}</span>
      </h2>
    </Reveal>
  )
}
