import { ImageResponse } from 'next/og'
import { siteConfig } from '@/config/site'

export const ogSize = { width: 1200, height: 630 }

interface OgCardOptions {
  eyebrow: string
  title: string
  subtitle?: string
  accent?: string
}

// Contour rings drawn as nested ellipses: a cheap stand-in for the hero's topo field.
function contours(accent: string) {
  const rings = [0, 1, 2, 3, 4, 5, 6, 7]
  return rings.map((i) => (
    <div
      key={i}
      style={{
        position: 'absolute',
        right: -220 + i * 34,
        top: -160 + i * 30,
        width: 760 - i * 68,
        height: 620 - i * 60,
        borderRadius: '50%',
        border: `2px solid ${accent}`,
        opacity: 0.12 + i * 0.05,
      }}
    />
  ))
}

export function ogCard({ eyebrow, title, subtitle, accent = '#9cc48a' }: OgCardOptions) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          backgroundColor: '#0f1411',
          backgroundImage:
            'linear-gradient(rgba(156,196,138,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(156,196,138,0.07) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          color: '#e8e4dc',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {contours(accent)}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, fontSize: 24, letterSpacing: 4, color: '#8a9183' }}>
          <div style={{ display: 'flex', border: '2px solid #8a9183', padding: '4px 12px', color: '#e8e4dc' }}>KC-01</div>
          <div style={{ display: 'flex', color: accent }}>{eyebrow.toUpperCase()}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 900 }}>
          <div style={{ display: 'flex', fontSize: title.length > 40 ? 64 : 84, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
            {title}
          </div>
          {subtitle && (
            <div style={{ display: 'flex', marginTop: 24, fontSize: 30, lineHeight: 1.35, color: '#b9bdb2' }}>{subtitle}</div>
          )}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22, letterSpacing: 3, color: '#8a9183' }}>
          <div style={{ display: 'flex' }}>{siteConfig.name.toUpperCase()}</div>
          <div style={{ display: 'flex' }}>
            {siteConfig.coordinates} · {siteConfig.url.replace('https://', '')}
          </div>
        </div>
      </div>
    ),
    ogSize,
  )
}
