import { siteConfig } from '@/config/site'
import { availability } from '@/config/now'
import { CopyButton } from '@/components/CopyButton'
import { Reveal } from '@/components/Reveal'

interface ContactRow {
  label: string
  value: string
  href: string
  external?: boolean
}

export function Signal() {
  const email = siteConfig.author.email
  const rows: ContactRow[] = [
    { label: 'github', value: siteConfig.links.github.replace('https://', ''), href: siteConfig.links.github, external: true },
    { label: 'linkedin', value: '/in/kairui-cheng', href: siteConfig.links.linkedin, external: true },
    { label: 'résumé', value: 'web version', href: '/resume' },
  ]

  return (
    // The contact section always uses the night palette ("deep forest").
    <section
      id="signal"
      data-waypoint="07"
      data-waypoint-name="Signal"
      data-tone="forest"
      aria-labelledby="signal-title"
      className="dark scroll-mt-20 bg-background py-24 text-foreground sm:py-32"
    >
      <div className="container mx-auto grid gap-14 px-4 sm:px-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="label-mono flex items-center gap-3 text-faint">
            <span className="text-accent">WPT 07</span>
            <span aria-hidden className="h-px w-8 bg-border-strong" />
            <span>Signal</span>
          </p>
          <h2 id="signal-title" className="mt-4 text-6xl leading-[1.02] tracking-tight sm:text-7xl">
            <em className="font-normal italic">Open a</em>
            <br />
            channel<span className="cursor-blink text-accent">_</span>
          </h2>
          {availability && <p className="mt-6 max-w-sm text-lg text-muted">{availability}</p>}
        </Reveal>

        <Reveal className="lg:col-span-7 lg:pt-16" delay={0.1}>
          <ul className="border-t border-border">
            <li className="flex items-center gap-4 border-b border-border py-5">
              <span className="w-20 shrink-0 text-xl text-foreground">email</span>
              <span aria-hidden className="hidden flex-1 border-b border-dotted border-border-strong sm:block" />
              <a href={`mailto:${email}`} className="label-mono min-w-0 truncate normal-case tracking-normal text-muted hover:text-foreground">
                {email}
              </a>
              <span className="text-accent">
                <CopyButton value={email} label="Copy email address" />
              </span>
            </li>
            {rows.map((row) => (
              <li key={row.label}>
                <a
                  href={row.href}
                  {...(row.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex items-center gap-4 border-b border-border py-5"
                >
                  <span className="w-20 shrink-0 text-xl text-foreground">{row.label}</span>
                  <span aria-hidden className="hidden flex-1 border-b border-dotted border-border-strong sm:block" />
                  <span className="label-mono normal-case tracking-normal text-muted group-hover:text-foreground">{row.value}</span>
                  <span aria-hidden className="text-accent transition-transform group-hover:translate-x-0.5">
                    {row.external ? '↗' : '→'}
                  </span>
                  {row.external && <span className="sr-only">(opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
