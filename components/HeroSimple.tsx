'use client'

import Link from 'next/link'

export function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center justify-center border-b border-border px-6 py-32">
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <h1 className="mb-8 font-serif text-6xl font-semibold leading-tight tracking-tight text-foreground sm:text-7xl lg:text-8xl">
          Hi! I&apos;m{' '}
          <span className="text-accent">Kairui Cheng</span>
        </h1>

        <p className="mx-auto mb-16 max-w-2xl text-xl leading-relaxed text-muted sm:text-2xl">
          A Computer Science student at the University of Washington passionate about AI, music,
          full-stack development, creative technology, baseball, running, and hiking.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap sm:gap-5">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 rounded border border-accent bg-accent px-10 py-4 font-medium text-on-accent transition-colors hover:bg-accent-hover"
          >
            <span>View My Work</span>
            <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>

          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 rounded border border-border-strong bg-surface-elevated px-10 py-4 font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <span>Read My Blog</span>
            <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>

          <a
            href="https://drive.google.com/file/d/1ngiq1iPajQNEImBeXHI88VnG40mBK1Sy/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded border border-border-strong bg-surface-elevated px-10 py-4 font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <svg
              className="h-5 w-5 shrink-0 text-current"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
            <span>Download Resume</span>
          </a>
        </div>
      </div>
    </section>
  )
}
