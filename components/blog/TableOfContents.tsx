'use client'

import { useEffect, useState } from 'react'
import type { TocEntry } from '@/lib/slug'

interface TableOfContentsProps {
  entries: TocEntry[]
}

export function TableOfContents({ entries }: TableOfContentsProps) {
  const [active, setActive] = useState<string>(entries[0]?.id ?? '')

  useEffect(() => {
    const els = entries.map((e) => document.getElementById(e.id)).filter((el): el is HTMLElement => !!el)
    if (els.length === 0) return
    const observer = new IntersectionObserver(
      (records) => {
        const visible = records.filter((r) => r.isIntersecting)
        if (visible.length > 0) setActive(visible[0].target.id)
      },
      { rootMargin: '-80px 0px -70% 0px' },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [entries])

  return (
    <nav aria-label="On this page">
      <p className="label-mono mb-3 text-faint">On this page</p>
      <ol className="space-y-2 border-l border-border">
        {entries.map((e) => {
          const isActive = e.id === active
          return (
            <li key={e.id}>
              <a
                href={`#${e.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`-ml-px block border-l py-0.5 text-sm transition-colors ${e.depth === 3 ? 'pl-7' : 'pl-4'} ${
                  isActive ? 'border-accent text-foreground' : 'border-transparent text-muted hover:text-foreground'
                }`}
              >
                {e.text}
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
