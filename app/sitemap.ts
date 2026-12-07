import type { MetadataRoute } from 'next'
import { siteConfig } from '@/config/site'
import { projects } from '@/data/projects'
import { getAllPosts } from '@/lib/blog'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url
  const posts = await getAllPosts()
  const staticRoutes = ['', '/about', '/projects', '/blog', '/resume'].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : 0.8,
  }))
  const projectRoutes = projects.map((p) => ({
    url: `${base}/projects/${p.id}`,
    changeFrequency: 'monthly' as const,
    priority: p.featured ? 0.7 : 0.4,
  }))
  const postRoutes = posts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: p.date ? new Date(p.date) : undefined,
    changeFrequency: 'yearly' as const,
    priority: 0.5,
  }))
  return [...staticRoutes, ...projectRoutes, ...postRoutes]
}
