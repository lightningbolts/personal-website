// Skills shown in the "Field readings" panel. "Seen in" is computed from the
// `skills` arrays in data/projects.ts and data/experience.ts, so only levels live here.

import { experience } from '@/data/experience'
import { projects } from '@/data/projects'

export interface Skill {
  key: string
  label: string
  /** 1–5 */
  level: 1 | 2 | 3 | 4 | 5
}

export const skills: Skill[] = [
  { key: 'typescript', label: 'TypeScript / React / Next.js', level: 4 },
  { key: 'kotlin', label: 'Kotlin Multiplatform / Compose', level: 4 },
  { key: 'swift', label: 'Swift / SwiftUI', level: 3 },
  { key: 'python', label: 'Python', level: 4 },
  { key: 'postgres', label: 'Supabase / Postgres', level: 4 },
  { key: 'threejs', label: 'Three.js / 3D geometry', level: 3 },
  { key: 'llm', label: 'LLM tooling (Gemini, Ollama, Claude)', level: 3 },
  { key: 'cloud', label: 'Cloud: Cloudflare, Azure, GCP, AWS, MongoDB', level: 3 },
  { key: 'go', label: 'Go', level: 2 },
  { key: 'systems', label: 'C / C++ / Java / Racket', level: 2 },
]

export interface SkillEvidence {
  id: string
  label: string
  /** 'project' links to the project; 'role' links to the trail log */
  kind: 'project' | 'role'
  featured: boolean
}

export function evidenceFor(skillKey: string): SkillEvidence[] {
  const roles: SkillEvidence[] = experience
    .filter((r) => r.skills.includes(skillKey))
    .map((r) => ({ id: r.id, label: r.org.split(',')[0], kind: 'role', featured: true }))
  const fromProjects: SkillEvidence[] = projects
    .filter((p) => p.skills.includes(skillKey))
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .map((p) => ({ id: p.id, label: p.title, kind: 'project', featured: p.featured }))
  // Roles first, then featured projects, then up to a few archive projects.
  const archive = fromProjects.filter((e) => !e.featured).slice(0, 2)
  return [...roles.filter((r) => r.id !== 'click'), ...fromProjects.filter((e) => e.featured), ...archive]
}
