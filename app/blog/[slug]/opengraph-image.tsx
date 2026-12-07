import { getAllPosts, getPostBySlug } from '@/lib/blog'
import { ogCard, ogSize } from '@/lib/og'

export const size = ogSize
export const contentType = 'image/png'
export const alt = 'Logbook entry'

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map((p) => ({ slug: p.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  return ogCard({
    eyebrow: post?.date ? `Logbook · ${post.date}` : 'Logbook',
    title: post?.title ?? 'Field notes',
    subtitle: post?.summary,
  })
}
