import type { Metadata } from 'next'
import { getAllPosts } from '@/lib/blog'
import { BlogList } from '@/components/BlogList'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Field notes from Kairui Cheng on software, AI, and creative technology.',
}

export default async function BlogPage() {
  const posts = await getAllPosts()
  const meta = posts.map(({ slug, title, date, summary, readingTime, tags }) => ({ slug, title, date, summary, readingTime, tags }))
  return <BlogList posts={meta} />
}
