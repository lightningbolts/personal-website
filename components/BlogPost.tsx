import Link from 'next/link'
import type { ReactNode } from 'react'
import type { BlogPost as BlogPostType } from '@/lib/blog'
import type { TocEntry } from '@/lib/slug'
import { TableOfContents } from '@/components/blog/TableOfContents'

interface AdjacentPost {
  slug: string
  title: string
}

interface BlogPostProps {
  post: BlogPostType
  toc: TocEntry[]
  newer?: AdjacentPost
  older?: AdjacentPost
  children: ReactNode
}

const proseClasses =
  'prose prose-stone prose-base max-w-none dark:prose-invert sm:prose-lg prose-headings:font-display prose-headings:tracking-tight prose-a:text-accent prose-a:underline-offset-4 hover:prose-a:text-accent-hover prose-img:rounded-none prose-pre:m-0 prose-pre:bg-transparent prose-pre:p-0 prose-code:before:content-none prose-code:after:content-none dark:prose-pre:bg-transparent [&_figure[data-rehype-pretty-code-figure]]:my-6 [&_figure[data-rehype-pretty-code-figure]]:overflow-hidden [&_figure[data-rehype-pretty-code-figure]]:border [&_figure[data-rehype-pretty-code-figure]]:border-border [&_figure[data-rehype-pretty-code-figure]]:bg-panel [&_figure[data-rehype-pretty-code-figure]_pre]:m-0 [&_figure[data-rehype-pretty-code-figure]_pre]:bg-transparent [&_figure[data-rehype-pretty-code-figure]_pre]:p-4 [&_pre]:overflow-x-auto [&_pre_code]:bg-transparent [&_pre_code]:text-[length:inherit]'

export function BlogPost({ post, toc, newer, older, children }: BlogPostProps) {
  const showToc = toc.length >= 2
  return (
    <article className="container mx-auto px-4 py-16 sm:px-6 sm:py-20">
      <Link href="/blog" className="label-mono text-muted hover:text-foreground">
        ← Logbook
      </Link>

      <header className="mt-8 max-w-4xl">
        <p className="label-mono flex flex-wrap items-center gap-x-3 gap-y-1 text-faint">
          <span className="text-accent">Log entry</span>
          <span aria-hidden className="h-px w-8 bg-border-strong" />
          {post.date && <time>{post.date}</time>}
          <span aria-hidden>·</span>
          <span>{post.readingTime}</span>
        </p>
        <h1 className="mt-4 text-4xl tracking-tight sm:text-5xl lg:text-6xl">{post.title}</h1>
        {post.summary && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{post.summary}</p>}
        {post.tags.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tags">
            {post.tags.map((tag) => (
              <li key={tag}>
                <Link
                  href={`/blog?tag=${encodeURIComponent(tag)}`}
                  className="label-mono block border border-border px-2 py-1 text-muted transition-colors hover:border-border-strong hover:text-foreground"
                >
                  {tag}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </header>

      <div className="mt-12 grid gap-12 border-t border-border pt-12 lg:grid-cols-12">
        <div className={`${proseClasses} lg:col-span-8`}>{children}</div>
        {showToc && (
          <aside className="hidden lg:col-span-3 lg:col-start-10 lg:block">
            <div className="sticky top-24">
              <TableOfContents entries={toc} />
            </div>
          </aside>
        )}
      </div>

      {(newer || older) && (
        <nav aria-label="More entries" className="mt-20 grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
          {older ? (
            <Link href={`/blog/${older.slug}`} className="group border border-border p-5 transition-colors hover:border-border-strong">
              <span className="label-mono text-faint">← Older entry</span>
              <span className="mt-2 block font-display text-xl tracking-tight group-hover:text-accent">{older.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {newer && (
            <Link href={`/blog/${newer.slug}`} className="group border border-border p-5 text-right transition-colors hover:border-border-strong">
              <span className="label-mono text-faint">Newer entry →</span>
              <span className="mt-2 block font-display text-xl tracking-tight group-hover:text-accent">{newer.title}</span>
            </Link>
          )}
        </nav>
      )}
    </article>
  )
}
