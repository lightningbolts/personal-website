import { getProject, projects } from '@/data/projects'
import { ogCard, ogSize } from '@/lib/og'

export const size = ogSize
export const contentType = 'image/png'
export const alt = 'Project survey card'

// Hex values of the accent tokens (dark theme), since OG images can't read CSS variables.
const accentHex: Record<string, string> = {
  moss: '#9cc48a',
  glacier: '#7cc3d1',
  granite: '#b3afa5',
  ember: '#e9875c',
  dusk: '#9aa6e0',
}

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }))
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const project = getProject(id)
  return ogCard({
    eyebrow: project ? `Survey · ${project.category}` : 'Survey',
    title: project?.title ?? 'Project',
    subtitle: project?.tagline,
    accent: accentHex[project?.accent ?? 'moss'],
  })
}
