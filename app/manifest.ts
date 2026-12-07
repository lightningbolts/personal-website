import type { MetadataRoute } from 'next'
import { siteConfig } from '@/config/site'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: 'KC',
    description: siteConfig.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#0f1411',
    theme_color: '#0f1411',
    icons: [{ src: '/apple-icon', sizes: '180x180', type: 'image/png' }],
  }
}
