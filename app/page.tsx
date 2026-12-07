import { getAllPosts } from '@/lib/blog'
import { Basecamp } from '@/components/home/Basecamp'
import { Readings } from '@/components/home/Readings'
import { TrailLogSection } from '@/components/home/TrailLogSection'
import { Waypoints } from '@/components/home/Waypoints'
import { DeepSurvey } from '@/components/explainers/DeepSurvey'
import { Logbook } from '@/components/home/Logbook'
import { Signal } from '@/components/home/Signal'
import { SectionDepth } from '@/components/motion/SectionDepth'

export default async function Home() {
  const posts = await getAllPosts()
  return (
    <>
      <Basecamp />
      <Readings />
      <TrailLogSection />
      <Waypoints />
      <DeepSurvey />
      <Logbook posts={posts} />
      <Signal />
      <SectionDepth />
    </>
  )
}
