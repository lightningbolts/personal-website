import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getAllPosts, getPostBySlug } from '@/lib/blog'
import { extractToc } from '@/lib/slug'
import { BlogPost } from '@/components/BlogPost'
import { BlogPostMdx } from '@/components/BlogPostMdx'

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.summary,
    openGraph: { type: 'article', title: post.title, description: post.summary },
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) notFound()

  // Posts are sorted newest first.
  const posts = await getAllPosts()
  const index = posts.findIndex((p) => p.slug === slug)
  const newer = index > 0 ? posts[index - 1] : undefined
  const older = index >= 0 && index < posts.length - 1 ? posts[index + 1] : undefined

  return (
    <BlogPost
      post={post}
      toc={extractToc(post.content)}
      newer={newer && { slug: newer.slug, title: newer.title }}
      older={older && { slug: older.slug, title: older.title }}
    >
      <BlogPostMdx source={post.content} />
    </BlogPost>
  )
}
