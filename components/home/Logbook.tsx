import Link from 'next/link'
import { RidgeSeam } from '@/components/motion/RidgeSeam'
import { format } from 'date-fns'
import type { BlogPost } from '@/lib/blog'
import { SectionHeader } from '@/components/home/SectionHeader'
import { Reveal } from '@/components/Reveal'

interface LogbookProps {
  posts: BlogPost[]
}

export function Logbook({ posts }: LogbookProps) {
  return (
    <section
      id="logbook"
      data-waypoint="06"
      data-tone="paper"
      data-waypoint-name="Logbook"
      aria-labelledby="logbook-title"
      className="relative scroll-mt-20 border-b border-border py-24 sm:py-32"
    >
      <RidgeSeam seed={6} />
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeader id="logbook-title" waypoint="06" name="Logbook" lead="Field" emphasis="notes." />
        <ol className="border-t border-border">
          {posts.slice(0, 3).map((post, i) => {
            const date = post.date ? format(new Date(post.date), 'yyyy-MM-dd') : ''
            return (
              <Reveal as="li" key={post.slug} delay={i * 0.12} x={80} y={0}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group grid gap-2 border-b border-border py-6 transition-colors hover:bg-surface/60 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-2"
                >
                  <span className="label-mono text-faint sm:col-span-3">Log {date}</span>
                  <span className="font-display text-2xl tracking-tight text-foreground sm:col-span-7">{post.title}</span>
                  <span className="label-mono flex items-center justify-between gap-3 text-muted sm:col-span-2 sm:justify-end">
                    {post.readingTime}
                    <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </Reveal>
            )
          })}
        </ol>
        <div className="mt-8 flex justify-end">
          <Link href="/blog" className="label-mono text-accent hover:text-accent-hover">
            All entries →
          </Link>
        </div>
      </div>
    </section>
  )
}
