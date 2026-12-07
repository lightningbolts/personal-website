import Link from 'next/link'
import { siteConfig } from '@/config/site'
import { activity, activityAsOf } from '@/config/now'

function Sparkline({ values }: { values: number[] }) {
  const w = 120
  const h = 24
  const max = Math.max(...values, 1)
  const step = w / (values.length - 1)
  const points = values.map((v, i) => `${(i * step).toFixed(1)},${(h - (v / max) * (h - 2) - 1).toFixed(1)}`).join(' ')
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} aria-hidden className="text-accent">
      <polyline points={points} fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
    </svg>
  )
}

export function Footer() {
  const year = new Date().getFullYear()
  const total = activity.reduce((a, b) => a + b, 0)

  return (
    <footer className="dark border-t print:hidden border-border bg-background text-foreground">
      <div className="container mx-auto flex flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <p className="label-mono text-muted">
            Station KC-01 · {siteConfig.coordinates} · signing off
          </p>
          <p className="label-mono text-faint">
            © {year} {siteConfig.name} · Built with Next.js ·{' '}
            <a
              href="https://github.com/lightningbolts/personal-website"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-foreground"
            >
              Source <span aria-hidden>↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-3" title={`GitHub contributions per week, 12 weeks to ${activityAsOf}`}>
            <Sparkline values={activity} />
            <span className="label-mono text-faint">
              {total.toLocaleString('en-US')} contributions / 12 wk
            </span>
          </div>
          <nav aria-label="Footer" className="label-mono flex gap-4 text-muted">
            <Link href="/projects" className="hover:text-foreground">Projects</Link>
            <Link href="/blog" className="hover:text-foreground">Blog</Link>
            <Link href="/resume" className="hover:text-foreground">Résumé</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
