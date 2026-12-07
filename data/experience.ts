// Experience, from the résumé dated 2026-11-17. Keep in sync with the résumé.

export interface Role {
  id: string
  org: string
  title: string
  location: string
  /** "YYYY-MM" */
  startDate: string
  /** "YYYY-MM"; omit while current */
  endDate?: string
  bullets: string[]
  /** Keys in data/skills.ts */
  skills: string[]
  relatedProjects?: string[]
  readouts?: { label: string; value: string }[]
}

export const experience: Role[] = [
  {
    id: 'synthia',
    org: 'Synthia Research',
    title: 'RLVR Fellow (part-time)',
    location: 'Remote',
    startDate: '2026-09',
    endDate: '2026-12',
    bullets: [
      'Built 40 deterministic RL environments and long-horizon coding tasks for evaluating frontier AI agents, with an emphasis on verifiability, exploit resistance, and calibrated difficulty.',
      'Built a Claude-based self-loop orchestration harness that scaled environment production to up to 10 environments a week.',
      'Shipped platform infrastructure and UI for all contributors; onboarded and managed 4 new interns and worked directly with the cofounders.',
    ],
    skills: ['python', 'llm'],
    readouts: [
      { label: 'Environments', value: '40' },
      { label: 'Throughput', value: 'up to 10/week' },
      { label: 'Interns onboarded', value: '4' },
    ],
  },
  {
    id: 'ubicomp',
    org: 'UbiComp Lab, University of Washington',
    title: 'Undergraduate Research Assistant',
    location: 'Seattle, WA',
    startDate: '2026-06',
    bullets: [
      'Researching 3D-printing software and multi-axis printing algorithms to simulate and control complex filament paths with EasyFEA, polyscope, and trimesh.',
      'Built 3D Slicer, a browser-based slicing tool that processes meshes, visualizes toolpaths, and generates G-code.',
    ],
    skills: ['python', 'threejs', 'typescript'],
    relatedProjects: ['3d-slicer'],
  },
  {
    id: 'click',
    org: 'Click Platforms',
    title: 'Co-founder & Tech Lead',
    location: 'Seattle, WA',
    startDate: '2025-10',
    bullets: [
      'Co-founded Click and lead engineering on a 7-person team building an in-person social connection and event app.',
      'Built cross-platform features in Swift, Kotlin Multiplatform, and TypeScript serverless APIs, including Bluetooth and QR pairing, automated batch pairing, and modular UI components.',
    ],
    skills: ['swift', 'kotlin', 'typescript', 'postgres'],
    relatedProjects: ['click', 'kestrel'],
  },
  {
    id: 'smi',
    org: 'Student Music Initiatives',
    title: 'Executive Director',
    location: 'Bothell, WA',
    startDate: '2024-08',
    endDate: '2025-06',
    bullets: [
      'Led a 100-volunteer organization, running logistics, rehearsals, and benefit performances.',
      'Raised $10,000+ for the American Cancer Society, Feeding America, and Listen and Talk.',
    ],
    skills: [],
    readouts: [
      { label: 'Volunteers', value: '100' },
      { label: 'Raised', value: '$10,000+' },
    ],
  },
]

export interface Education {
  institution: string
  degree: string
  period: string
  location: string
  details?: string
}

export const education: Education[] = [
  {
    institution: 'University of Washington',
    degree: 'B.S. in Computer Science & Applied Mathematics',
    details: 'UW Interdisciplinary Honors Program',
    period: '2025 – 2028',
    location: 'Seattle, WA',
  },
  {
    institution: 'Inglemoor High School',
    degree: 'IB Diploma (38/45)',
    details: 'SAT 1570 · National Merit Finalist',
    period: '2021 – 2025',
    location: 'Kenmore, WA',
  },
]
