'use client'

import Link from 'next/link'
import { format } from 'date-fns'
import { useEffect, useMemo, useState } from 'react'
import { Reveal } from '@/components/Reveal'

export interface BlogPostMeta {
  slug: string
  title: string
  date: string
  summary: string
  readingTime: string
  tags: string[]
}

interface BlogListProps {
  posts: BlogPostMeta[]
}

const ALL = 'all'

function shortDate(date: string): string {
  const d = new Date(date)
  return Number.isNaN(d.getTime()) ? '' : format(d, 'yyyy-MM-dd')
}

export function BlogList({ posts }: BlogListProps) {
  const [selectedTag, setSelectedTag] = useState<string>(ALL)

  // Tag links from post pages arrive as /blog?tag=…
  useEffect(() => {
    const tag = new URLSearchParams(window.location.search).get('tag')
    if (tag) setSelectedTag(tag)
  }, [])

  const selectTag = (tag: string) => {
    setSelectedTag(tag)
    const url = tag === ALL ? '/blog' : `/blog?tag=${encodeURIComponent(tag)}`
    window.history.replaceState(null, '', url)
  }

  const allTags = useMemo(() => {
    const counts = new Map<string, number>()
    for (const post of posts) for (const tag of post.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1)
    return Array.from(counts.entries()).sort((a, b) => a[0].localeCompare(b[0]))
  }, [posts])

  const filtered = useMemo(
    () => (selectedTag === ALL ? posts : posts.filter((p) => p.tags.includes(selectedTag))),
    [posts, selectedTag],
  )

  return (
    <div className="container mx-auto px-4 py-20 sm:px-6 sm:py-24">
      <p className="label-mono flex items-center gap-3 text-faint">
        <span className="text-accent">WPT 06</span>
        <span aria-hidden className="h-px w-8 bg-border-strong" />
        <span>Logbook · all entries</span>
      </p>
      <h1 className="mt-4 text-5xl tracking-tight sm:text-6xl lg:text-7xl">
        Field <em className="font-normal italic text-accent">notes.</em>
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-muted">
        Notes on software, AI, and whatever else I&apos;m chewing on, restaurants included.
      </p>

      {allTags.length > 0 && (
        <div className="mt-12 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by tag">
          {[[ALL, posts.length] as const, ...allTags].map(([tag, count]) => {
            const active = selectedTag === tag
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={active}
                onClick={() => selectTag(tag)}
                className={`label-mono border px-3 py-1.5 transition-colors ${
                  active ? 'border-accent bg-accent text-on-accent' : 'border-border text-muted hover:border-border-strong hover:text-foreground'
                }`}
              >
                {tag === ALL ? 'All' : tag} <span className="opacity-70">{count}</span>
              </button>
            )
          })}
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? 'entry' : 'entries'} shown
      </p>

      {filtered.length === 0 ? (
        <p className="mt-10 border-y border-border py-10 text-muted">No entries with that tag yet.</p>
      ) : (
        <ol className="mt-8 border-t border-border">
          {filtered.map((post, i) => (
            <Reveal as="li" key={post.slug} delay={Math.min(i, 6) * 0.04}>
              <Link
                href={`/blog/${post.slug}`}
                className="group grid gap-2 border-b border-border py-7 transition-colors hover:bg-surface/60 sm:grid-cols-12 sm:gap-6 sm:px-2"
              >
                <span className="label-mono text-faint sm:col-span-3 sm:pt-2">Log {shortDate(post.date)}</span>
                <span className="sm:col-span-7">
                  <span className="block font-display text-2xl tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-3xl">
                    {post.title}
                  </span>
                  {post.summary && <span className="mt-2 block leading-relaxed text-muted">{post.summary}</span>}
                  {post.tags.length > 0 && (
                    <span className="label-mono mt-3 block text-faint">{post.tags.join(' · ')}</span>
                  )}
                </span>
                <span className="label-mono flex items-center justify-between gap-3 text-muted sm:col-span-2 sm:justify-end sm:pt-2">
                  {post.readingTime}
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ol>
      )}
    </div>
  )
}
