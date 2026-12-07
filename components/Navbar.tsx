'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { MotionToggle } from '@/components/MotionToggle'
import { duration, ease } from '@/lib/motion'

interface NavItem {
  num: string
  name: string
  anchor: string
}

const navItems: NavItem[] = [
  { num: '02', name: 'About', anchor: 'readings' },
  { num: '03', name: 'Experience', anchor: 'trail-log' },
  { num: '04', name: 'Work', anchor: 'waypoints' },
  { num: '05', name: 'Survey', anchor: 'survey' },
  { num: '06', name: 'Writing', anchor: 'logbook' },
  { num: '07', name: 'Contact', anchor: 'signal' },
]

// A fixed ridge line used as the scroll-progress "elevation profile".
const RIDGE =
  'M0 13 L40 11 L70 12 L110 6 L140 9 L180 4 L215 8 L250 2 L290 7 L330 5 L370 10 L410 6 L450 9 L490 3 L530 8 L570 6 L610 11 L650 7 L690 10 L730 5 L770 9 L810 12 L850 8 L890 11 L930 9 L970 12 L1000 13'

function routeLabel(pathname: string): string {
  if (pathname.startsWith('/blog/')) return 'Logbook · entry'
  if (pathname.startsWith('/blog')) return 'Logbook'
  if (pathname.startsWith('/projects/')) return 'Waypoints · survey'
  if (pathname.startsWith('/projects')) return 'Waypoints · archive'
  if (pathname.startsWith('/about')) return 'Readings · full story'
  if (pathname.startsWith('/resume')) return 'Résumé'
  return 'Off map'
}

const TONES: Record<string, { light: string; dark: string }> = {
  mist: { light: '#e2e3dc', dark: '#121915' },
  forest: { light: '#0f1411', dark: '#0b0f0d' },
}

export function Navbar() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState({ num: '01', name: 'Basecamp' })
  const [progress, setProgress] = useState(0)
  const menuRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  // Scroll progress for the elevation profile.
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [pathname])

  // Current waypoint + section background tone (home page only).
  useEffect(() => {
    const root = document.documentElement
    root.style.removeProperty('--section-bg')
    if (!isHome) return
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-waypoint]'))
    const visible = new Map<HTMLElement, number>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) visible.set(entry.target as HTMLElement, entry.intersectionRatio)
        let best: HTMLElement | null = null
        let bestRatio = 0
        visible.forEach((ratio, el) => {
          if (ratio > bestRatio) {
            best = el
            bestRatio = ratio
          }
        })
        if (!best) return
        const el = best as HTMLElement
        setCurrent({ num: el.dataset.waypoint ?? '', name: el.dataset.waypointName ?? '' })
        const tone = el.dataset.tone ? TONES[el.dataset.tone] : undefined
        if (tone) {
          root.style.setProperty('--section-bg', root.classList.contains('dark') ? tone.dark : tone.light)
        } else {
          root.style.removeProperty('--section-bg')
        }
      },
      { threshold: [0, 0.15, 0.3, 0.5, 0.75, 1], rootMargin: '-20% 0px -40% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => {
      observer.disconnect()
      root.style.removeProperty('--section-bg')
    }
  }, [isHome])

  // Mobile menu: close on route change and Escape; keep focus inside while open.
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
      if (e.key === 'Tab' && menuRef.current) {
        const focusable = menuRef.current.querySelectorAll<HTMLElement>('a, button')
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    menuRef.current?.querySelector<HTMLElement>('a')?.focus()
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const readout = isHome ? `WPT ${current.num} · ${current.name}` : routeLabel(pathname)
  const href = (anchor: string) => (isHome ? `#${anchor}` : `/#${anchor}`)

  return (
    <header className="sticky top-0 z-50 print:hidden w-full border-b border-border bg-surface/85 backdrop-blur-md">
      <nav aria-label="Main" className="container mx-auto flex h-16 items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-4">
          <Link href="/" className="label-mono shrink-0 border border-accent px-2 py-1 font-medium text-accent">
            KC-01
          </Link>
          <div className="hidden min-w-0 overflow-hidden sm:block" aria-live="off">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={readout}
                className="label-mono block truncate text-muted"
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: duration.fast, ease }}
              >
                {readout}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        <div className="hidden items-center gap-5 xl:flex">
          <ul className="flex items-center gap-4 xl:gap-5">
            {navItems.map((item) => {
              const active = isHome && current.num === item.num
              return (
                <li key={item.anchor}>
                  <a
                    href={href(item.anchor)}
                    aria-current={active ? 'location' : undefined}
                    className={`whitespace-nowrap text-sm transition-colors hover:text-foreground ${active ? 'text-foreground' : 'text-muted'}`}
                  >
                    <span className="label-mono mr-1 text-[0.65rem] text-accent">{item.num}</span>
                    {item.name}
                  </a>
                </li>
              )
            })}
          </ul>
          <MotionToggle />
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <ThemeToggle />
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="label-mono border border-border px-3 py-1.5 text-muted hover:text-foreground"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </nav>

      {/* Elevation-profile progress line */}
      <svg aria-hidden viewBox="0 0 1000 14" preserveAspectRatio="none" className="absolute -bottom-px left-0 h-3.5 w-full">
        <defs>
          <clipPath id="ridge-progress">
            <rect x="0" y="0" width={progress * 1000} height="14" />
          </clipPath>
        </defs>
        <path d={RIDGE} fill="none" stroke="var(--border-strong)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <path
          d={RIDGE}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          clipPath="url(#ridge-progress)"
        />
      </svg>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: duration.fast, ease }}
            className="overflow-hidden border-t border-border bg-surface xl:hidden"
          >
            <ul className="container mx-auto px-4 py-3">
              <li>
                <Link href="/" onClick={() => setOpen(false)} className="flex gap-3 border-b border-border py-3 text-foreground">
                  <span className="label-mono text-accent">01</span> Home
                </Link>
              </li>
              {navItems.map((item) => (
                <li key={item.anchor}>
                  <a
                    href={href(item.anchor)}
                    onClick={() => setOpen(false)}
                    className={`flex gap-3 border-b border-border py-3 ${
                      isHome && current.num === item.num ? 'text-foreground' : 'text-muted'
                    }`}
                  >
                    <span className="label-mono text-accent">{item.num}</span> {item.name}
                  </a>
                </li>
              ))}
              <li className="flex gap-4 py-4">
                <Link href="/projects" onClick={() => setOpen(false)} className="label-mono text-muted">
                  Archive
                </Link>
                <Link href="/blog" onClick={() => setOpen(false)} className="label-mono text-muted">
                  Blog
                </Link>
                <Link href="/resume" onClick={() => setOpen(false)} className="label-mono text-muted">
                  Résumé
                </Link>
              </li>
              <li className="pb-4">
                <MotionToggle />
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
