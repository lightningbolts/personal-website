import type { Metadata, Viewport } from 'next'
import { JetBrains_Mono, Libre_Franklin, Newsreader } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { KonamiCode } from '@/components/KonamiCode'
import { siteConfig } from '@/config/site'
import { motionInitScript } from '@/lib/motion'
import { Providers } from './providers'
import { Analytics } from "@vercel/analytics/next"

const libreFranklin = Libre_Franklin({
  subsets: ['latin'],
  variable: '--font-libre-franklin',
  display: 'swap',
})

const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-newsreader',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500'],
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#e8e4dc' },
    { media: '(prefers-color-scheme: dark)', color: '#0f1411' },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    'Kairui Cheng',
    'Full-Stack Developer',
    'AI',
    'Machine Learning',
    'University of Washington',
    'Computer Science',
    'Applied Mathematics',
  ],
  authors: [
    {
      name: siteConfig.author.name,
      url: siteConfig.url,
    },
  ],
  creator: siteConfig.author.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
  },
}

// Structured data for search engines. Public facts only: never add a phone number.
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteConfig.name,
  url: siteConfig.url,
  jobTitle: 'Co-founder & Tech Lead',
  worksFor: { '@type': 'Organization', name: 'Click Platforms' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Washington' },
  address: { '@type': 'PostalAddress', addressLocality: 'Seattle', addressRegion: 'WA', addressCountry: 'US' },
  sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionInitScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body className={`${libreFranklin.variable} ${newsreader.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <Providers>
          <KonamiCode>
            <a
              href="#main"
              className="label-mono sr-only z-[100] bg-accent px-4 py-3 text-on-accent focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
            >
              Skip to content
            </a>
            <div className="flex min-h-screen flex-col">
              <Navbar />
              <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
                {children}
              </main>
              <Footer />
            </div>
          </KonamiCode>
        </Providers>
        <Analytics />
      </body>
    </html>
  )
}
