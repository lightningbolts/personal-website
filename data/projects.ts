// Project data for the portfolio. Featured projects drive the home page "Waypoints";
// everything else appears in the /projects archive.
// Results figures come from the résumé only (see docs/website-upgrade-spec.md §6.4).

export type Accent = 'moss' | 'glacier' | 'granite' | 'ember' | 'dusk'
export type ProjectCategory = 'web' | 'mobile' | 'ml-data' | 'systems' | 'games' | 'tools'
export type ExplainerId = 'click' | 'kestrel' | 'wtbb'

export interface ArchitectureNode {
  id: string
  label: string
  sublabel?: string
  col: number
  row: number
}

export interface ArchitectureEdge {
  from: string
  to: string
  label?: string
}

export interface Architecture {
  nodes: ArchitectureNode[]
  edges: ArchitectureEdge[]
  caption?: string
}

export interface Readout {
  label: string
  value: string
}

export interface ProjectBuild {
  platform: 'android' | 'ios' | 'web'
  label: string
  repo?: string
  techStack: string[]
  highlights: string[]
}

export interface Project {
  id: string
  title: string
  tagline: string
  description: string
  longDescription: string
  /** "YYYY-MM". Omit when unknown; undated projects sort last. */
  startDate?: string
  /** "YYYY-MM". Omit for ongoing work. */
  endDate?: string
  role?: string
  status?: 'live' | 'in-progress' | 'archived'
  category: ProjectCategory
  techStack: string[]
  /** Keys in data/skills.ts */
  skills: string[]
  image: string
  github?: string
  demo?: string
  builds?: ProjectBuild[]
  featured: boolean
  flagship?: boolean
  accent?: Accent
  architecture?: Architecture
  results?: Readout[]
  /** Short line shown above Results, e.g. to label v1 figures. */
  resultsNote?: string
  /** Id in data/experience.ts */
  relatedRole?: string
  /** Id of the predecessor project */
  lineage?: string
  explainer?: ExplainerId
  caseStudy?: boolean
}

export const projects: Project[] = [
  {
    id: 'click',
    title: 'Click',
    tagline: 'stop scrolling, start living',
    description:
      'A people-first social app that turns brief in-person encounters into lasting connections, built as three native clients on one backend.',
    longDescription:
      'Phones confirm they shared the same room using corroborating signals — Bluetooth Low Energy, an 18.5 kHz ultrasonic chirp, and progressive GPS — then open a chat and a "memory capsule" of the moment. When three or more people connect at once, the backend verifies a full group clique. Android runs on Kotlin Multiplatform, iOS is a native Swift 6 rewrite, and the web companion adds events and venue insights.',
    startDate: '2025-10',
    role: 'Co-founder & Tech Lead · team of 7',
    status: 'live',
    category: 'mobile',
    techStack: ['Swift', 'SwiftUI', 'Kotlin Multiplatform', 'Compose', 'Next.js', 'Supabase', 'Postgres', 'LiveKit'],
    skills: ['typescript', 'kotlin', 'swift', 'postgres'],
    image: '/projects/click_platforms.png',
    demo: 'https://joinclick.co',
    featured: true,
    flagship: true,
    accent: 'moss',
    relatedRole: 'click',
    explainer: 'click',
    caseStudy: true,
    builds: [
      {
        platform: 'android',
        label: 'Android',
        repo: 'https://github.com/lightningbolts/click',
        techStack: ['Kotlin Multiplatform', 'Compose Multiplatform', 'Ktor', 'Supabase KMP', 'FCM'],
        highlights: [
          'Business logic shared in commonMain; platform code only for BLE, audio, and GPS',
          'Realtime chat and presence over Supabase channels',
          'Opt-in memory capsules from barometer and ambient-noise readings',
        ],
      },
      {
        platform: 'ios',
        label: 'iOS',
        repo: 'https://github.com/lightningbolts/click-ios',
        techStack: ['Swift 6', 'SwiftUI', 'Structured concurrency', 'Observation', 'Keychain'],
        highlights: [
          'Native rewrite replacing the earlier Kotlin Multiplatform iOS target',
          'Keeps existing sessions through a Keychain migration and stays compatible with encrypted chat history',
          'Ships an App Clip and a Notification Service Extension',
        ],
      },
      {
        platform: 'web',
        label: 'Web',
        repo: 'https://github.com/lightningbolts/click-web',
        techStack: ['Next.js', 'React', 'Tailwind CSS', 'Supabase', 'Edge Functions', 'LiveKit'],
        highlights: [
          'Dashboard and realtime chat for signed-in users',
          'Public event pages with guest RSVP',
          'Click for Business insights: heatmaps and anonymized activity',
        ],
      },
    ],
    architecture: {
      nodes: [
        { id: 'android', label: 'Android', sublabel: 'Kotlin Multiplatform', col: 0, row: 0 },
        { id: 'ios', label: 'iOS', sublabel: 'Swift 6 · SwiftUI', col: 1, row: 0 },
        { id: 'web', label: 'Web', sublabel: 'Next.js', col: 2, row: 0 },
        { id: 'edge', label: 'Edge Functions', sublabel: 'proximity clustering', col: 1, row: 1 },
        { id: 'db', label: 'Postgres + RLS', sublabel: 'GIN clique lookup', col: 1, row: 2 },
        { id: 'realtime', label: 'Realtime', sublabel: 'chat · presence', col: 0, row: 3 },
        { id: 'push', label: 'Push', sublabel: 'FCM · APNs', col: 2, row: 3 },
      ],
      edges: [
        { from: 'android', to: 'edge', label: 'tri-factor' },
        { from: 'ios', to: 'edge' },
        { from: 'web', to: 'edge' },
        { from: 'edge', to: 'db' },
        { from: 'db', to: 'realtime' },
        { from: 'db', to: 'push' },
      ],
      caption:
        'Three native clients, one Supabase backend. Group cliques are confirmed with one indexed array-containment lookup instead of a graph crawl.',
    },
    results: [
      { label: 'Team', value: '7' },
      { label: 'Role', value: 'Co-founder + Tech Lead' },
      { label: 'Platforms', value: '3' },
      { label: 'Since', value: 'Oct 2025' },
    ],
  },
  {
    id: 'kestrel',
    title: 'Kestrel',
    tagline: '50 legislatures, one alert',
    description:
      'Legislative tracking for every state legislature and Congress, rebuilt from the ground up as the successor to StatePulse.',
    longDescription:
      'Kestrel collects bills, actions, votes, and text from free public sources — open-source scrapers, official feeds, and bulk files — and turns them into alerts, dashboards, and shared lists for advocacy groups and campaigns. It is designed around the lessons of StatePulse: no dependence on keyed APIs, one code path that writes every bill and event, and no mock data on live pages.',
    startDate: '2026-11',
    status: 'live',
    category: 'ml-data',
    techStack: ['Python', 'Next.js', 'TypeScript', 'Postgres', 'Cloudflare Workers', 'Open States'],
    skills: ['python', 'typescript', 'postgres', 'cloud'],
    image: '/projects/statepulse.png',
    demo: 'https://kestrel.joinclick.co/',
    featured: true,
    accent: 'glacier',
    lineage: 'statepulse',
    explainer: 'kestrel',
    caseStudy: true,
    architecture: {
      nodes: [
        { id: 'scrapers', label: 'State scrapers', sublabel: 'Open States', col: 0, row: 0 },
        { id: 'wa', label: 'WA Legislature', sublabel: 'official feed', col: 1, row: 0 },
        { id: 'congress', label: 'Congress', sublabel: 'govinfo · bulk data', col: 2, row: 0 },
        { id: 'raw', label: 'Raw payloads', sublabel: 'stored with hash', col: 1, row: 1 },
        { id: 'normalizer', label: 'Normalizer', sublabel: 'the only writer', col: 1, row: 2 },
        { id: 'alerts', label: 'Alerts', sublabel: 'from the event log', col: 0, row: 3 },
        { id: 'site', label: 'Web app', sublabel: 'Next.js on Workers', col: 2, row: 3 },
      ],
      edges: [
        { from: 'scrapers', to: 'raw' },
        { from: 'wa', to: 'raw' },
        { from: 'congress', to: 'raw' },
        { from: 'raw', to: 'normalizer', label: 'parse' },
        { from: 'normalizer', to: 'alerts' },
        { from: 'normalizer', to: 'site' },
      ],
      caption:
        'Free public sources in, one normalizer writing every bill and event, alerts and pages reading from it.',
    },
    resultsNote: 'v1 · StatePulse',
    results: [
      { label: 'Active users', value: '200+' },
      { label: 'Monthly visitors', value: '5,000+' },
      { label: 'Impressions', value: '100,000+' },
      { label: 'Bills indexed', value: '250,000+' },
      { label: 'Coverage', value: '50 states + Congress' },
      { label: 'Summer of Making', value: '30th of 5,000+' },
    ],
  },
  {
    id: 'wheres-that-baseball',
    title: "Where's That Baseball",
    tagline: 'pitch to probability, live',
    description:
      'A live MLB companion: pitch-by-pitch feeds, at-bat outcome probabilities, ballpark spray charts, and 3D hit trajectories.',
    longDescription:
      'A Go worker polls live games and sends each game state to scikit-learn models that predict eleven at-bat outcomes and steal attempts. Predictions land in Supabase and stream to a Next.js app that draws probability bars, spray charts for every ballpark, and 3D hit paths.',
    startDate: '2026-06',
    role: 'Solo',
    status: 'live',
    category: 'ml-data',
    techStack: ['Next.js', 'TypeScript', 'Three.js', 'Go', 'Python', 'scikit-learn', 'Supabase'],
    skills: ['typescript', 'python', 'go', 'threejs', 'postgres'],
    image: '/projects/wheres_that_baseball.png',
    github: 'https://github.com/lightningbolts/wheres-that-baseball',
    demo: 'https://www.wtbb.org/',
    featured: true,
    accent: 'ember',
    explainer: 'wtbb',
    caseStudy: true,
    architecture: {
      nodes: [
        { id: 'mlb', label: 'MLB Stats API', sublabel: 'live game feeds', col: 0, row: 0 },
        { id: 'ingestor', label: 'Ingestor', sublabel: 'Go · polls every few s', col: 1, row: 0 },
        { id: 'ml', label: 'ml-engine', sublabel: 'Python · scikit-learn', col: 2, row: 0 },
        { id: 'db', label: 'Supabase', sublabel: 'Postgres', col: 1, row: 1 },
        { id: 'web', label: 'Web app', sublabel: 'Next.js · Three.js', col: 1, row: 2 },
      ],
      edges: [
        { from: 'ingestor', to: 'mlb', label: 'poll' },
        { from: 'ingestor', to: 'ml', label: '/predict' },
        { from: 'ingestor', to: 'db', label: 'write' },
        { from: 'db', to: 'web', label: 'realtime' },
      ],
      caption: 'Poll, predict, store, stream: a pitch becomes eleven outcome probabilities in seconds.',
    },
  },
  {
    id: '3d-slicer',
    title: '3D Slicer',
    tagline: 'STL in, G-code out',
    description: 'A browser STL slicer with 3D preview, layer scrubbing, and Prusa MK4 G-code export.',
    longDescription:
      'Built during research at the UW UbiComp Lab. Upload an STL, slice it in the browser, and download Prusa MK4 G-code. Includes a Three.js preview with layer scrubbing, a 2D contour view, print parameters, and dynamic layer height written as mathjs expressions.',
    startDate: '2026-05',
    role: 'Undergraduate researcher · UbiComp Lab',
    status: 'live',
    category: 'tools',
    techStack: ['React', 'TypeScript', 'Vite', 'Three.js', 'mathjs'],
    skills: ['typescript', 'threejs'],
    image: '/projects/3d_slicer.png',
    github: 'https://github.com/lightningbolts/3d-slicer',
    demo: 'https://lightningbolts.github.io/3d-slicer/',
    featured: true,
    accent: 'granite',
    relatedRole: 'ubicomp',
    architecture: {
      nodes: [
        { id: 'stl', label: 'STL upload', sublabel: 'mesh geometry', col: 0, row: 0 },
        { id: 'slice', label: 'Slicer', sublabel: 'plane intersections', col: 1, row: 0 },
        { id: 'paths', label: 'Toolpaths', sublabel: 'contours + infill', col: 2, row: 0 },
        { id: 'preview', label: '3D preview', sublabel: 'Three.js', col: 1, row: 1 },
        { id: 'gcode', label: 'G-code', sublabel: 'Prusa MK4', col: 2, row: 1 },
      ],
      edges: [
        { from: 'stl', to: 'slice' },
        { from: 'slice', to: 'paths' },
        { from: 'paths', to: 'preview' },
        { from: 'paths', to: 'gcode', label: 'export' },
      ],
      caption: 'Everything runs in the browser: no upload server, no install.',
    },
    results: [
      { label: 'Context', value: 'UbiComp Lab research' },
      { label: 'Output', value: 'Prusa MK4 G-code' },
    ],
  },
  {
    id: 'anor',
    title: 'Anor',
    tagline: 'links that burn out',
    description: 'A privacy-first URL shortener with self-destructing links.',
    longDescription:
      'Named for the Elvish word for "flame," Anor creates temporary links that expire after a set time or number of uses, so shared content stays private.',
    startDate: '2025-07',
    role: 'Solo',
    status: 'live',
    category: 'web',
    techStack: ['Next.js', 'TypeScript', 'MongoDB', 'Tailwind CSS'],
    skills: ['typescript', 'cloud'],
    image: '/projects/anor.png',
    github: 'https://github.com/lightningbolts/anor',
    demo: 'https://anor-mine.vercel.app',
    featured: true,
    accent: 'dusk',
    architecture: {
      nodes: [
        { id: 'create', label: 'Create link', sublabel: 'expiry rules', col: 0, row: 0 },
        { id: 'api', label: 'API route', sublabel: 'Next.js', col: 1, row: 0 },
        { id: 'db', label: 'MongoDB', sublabel: 'uses · expiry', col: 2, row: 0 },
        { id: 'visit', label: 'Visit', sublabel: 'redirect or 410', col: 1, row: 1 },
      ],
      edges: [
        { from: 'create', to: 'api' },
        { from: 'api', to: 'db', label: 'store' },
        { from: 'visit', to: 'db', label: 'check + count' },
      ],
      caption: 'Each visit checks and counts uses before redirecting; expired links stop resolving.',
    },
  },
  {
    id: 'statepulse',
    title: 'StatePulse',
    tagline: 'v1 of Kestrel',
    description:
      'Legislative tracker for all 50 states and Congress, with LLM ingestion pipelines and full-text search. Succeeded by Kestrel.',
    longDescription:
      'A full-stack platform tracking legislation across all 50 U.S. states and Congress, serving 200+ active users and 5,000+ monthly visitors. Custom LLM ingestion pipelines scrape legislative sites and index 250,000+ bills with full-text search. Placed 30th of 5,000+ in the Summer of Making hackathon.',
    startDate: '2025-06',
    endDate: '2026-10',
    role: 'Solo',
    status: 'archived',
    category: 'ml-data',
    techStack: ['React', 'Next.js', 'TypeScript', 'MongoDB', 'Python', 'Azure', 'MapLibre GL', 'Gemini API'],
    skills: ['typescript', 'python', 'llm', 'cloud'],
    image: '/projects/statepulse.png',
    github: 'https://github.com/lightningbolts/state-pulse',
    demo: 'https://statepulse.me',
    featured: false,
  },
  {
    id: 'personal-website',
    title: 'Personal Website',
    tagline: 'it lists itself',
    description: 'The site you are reading: Next.js, Tailwind CSS, Framer Motion, and an MDX blog.',
    longDescription:
      'Next.js App Router, Tailwind CSS, Framer Motion, an MDX blog, and light and dark themes. Open source and deployed on Vercel.',
    startDate: '2025-10',
    status: 'live',
    category: 'web',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'MDX'],
    skills: ['typescript'],
    image: '/projects/personal_website.jpg',
    github: 'https://github.com/lightningbolts/personal-website',
    demo: 'https://kairui-cheng.vercel.app/',
    featured: false,
  },
  {
    id: 'baseball-sim',
    title: 'Baseball Simulator',
    tagline: 'the 2026 season, simulated',
    description: 'Season simulator that loads the real MLB schedule and team data.',
    longDescription: 'Simulates the 2026 season with real schedule loading and team data, built with React, TypeScript, Vite, and the Gemini API.',
    startDate: '2026-01',
    status: 'live',
    category: 'games',
    techStack: ['TypeScript', 'React', 'Vite', 'Gemini API', 'Python'],
    skills: ['typescript', 'llm'],
    image: '/projects/baseball_sim.jpg',
    github: 'https://github.com/lightningbolts/Baseball-Sim',
    demo: 'https://lightningbolts.github.io/Baseball-Sim/',
    featured: false,
  },
  {
    id: 'tycoon',
    title: 'Tycoon',
    tagline: 'a 1979 classic, rebuilt',
    description: 'A modern take on the 1979 business simulation game "Tycoon".',
    longDescription: 'A web-based simulation game where players build and manage a business empire, with modern theming and a dynamic economy.',
    startDate: '2025-07',
    status: 'live',
    category: 'games',
    techStack: ['React', 'Node.js', 'Tailwind CSS'],
    skills: ['typescript'],
    image: '/projects/tycoon.png',
    github: 'https://github.com/lightningbolts/tycoon',
    demo: 'https://tycoon-1b.vercel.app',
    featured: false,
  },
  {
    id: 'crop-connect',
    title: 'Crop Connect',
    tagline: 'surplus food, matched',
    description: 'A minimalist app matching food donors and volunteers with local food banks.',
    longDescription: 'A mobile-friendly web app that connects food donors with local food banks and pantries, so surplus food reaches people who need it.',
    status: 'live',
    category: 'web',
    techStack: ['React', 'Leaflet', 'Next.js', 'MongoDB', 'Tailwind CSS'],
    skills: ['typescript'],
    image: '/projects/crop_connect.png',
    demo: 'https://crop-connect.vercel.app',
    featured: false,
  },
  {
    id: 'digit-recognition',
    title: 'Digit Recognition',
    tagline: 'MNIST with a CNN',
    description: 'Handwritten digit recognition with convolutional neural networks.',
    longDescription: 'A convolutional neural network trained and evaluated on MNIST with Python and TensorFlow.',
    startDate: '2024-04',
    status: 'archived',
    category: 'ml-data',
    techStack: ['Python', 'TensorFlow'],
    skills: ['python'],
    image: '/projects/digit_recognition.png',
    github: 'https://github.com/lightningbolts/digit-recognition',
    featured: false,
  },
  {
    id: 'pathfinder',
    title: 'Pathfinder',
    tagline: 'watch the search happen',
    description: 'An interactive pathfinding algorithm visualizer.',
    longDescription: 'Draw a grid, set start and end points, and watch different pathfinding algorithms find the shortest path in real time.',
    startDate: '2024-03',
    status: 'live',
    category: 'tools',
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    skills: ['typescript'],
    image: '/projects/pathfinder.png',
    github: 'https://github.com/lightningbolts/pathfinder',
    demo: 'https://pathfinder-psi.vercel.app',
    featured: false,
  },
  {
    id: 'taipan-benchmarks',
    title: 'Taipan Benchmarks',
    tagline: 'compare CPU runs',
    description: 'A Next.js site for publishing and comparing CPU benchmark results.',
    longDescription: 'Download native benchmarks for Windows, macOS, or Linux, run them, and results sync to the site.',
    startDate: '2023-12',
    status: 'archived',
    category: 'web',
    techStack: ['Next.js', 'React', 'Tailwind CSS', 'JavaScript'],
    skills: ['typescript'],
    image: '/projects/taipan_benchmarks.jpg',
    github: 'https://github.com/lightningbolts/taipan-benchmarks',
    demo: 'https://taipan-benchmarks.vercel.app/',
    featured: false,
  },
  {
    id: 'cpu-benchmark',
    title: 'CPU Benchmark',
    tagline: 'native numeric benchmarks',
    description: 'Cross-platform prime and numeric benchmarks in C with a results UI.',
    longDescription: 'C benchmarks for Linux, macOS, and Windows with OpenSSL-linked builds and a web view for exploring runs.',
    startDate: '2023-11',
    status: 'archived',
    category: 'systems',
    techStack: ['C', 'Python', 'JavaScript', 'Rust'],
    skills: ['systems'],
    image: '/projects/cpu_benchmark.jpg',
    github: 'https://github.com/lightningbolts/CPU-Benchmark',
    featured: false,
  },
  {
    id: 'lichess-bot-leaderboards',
    title: 'Lichess Bot Leaderboards',
    tagline: 'engine rankings, automated',
    description: 'Automated leaderboards for Lichess engine bots by time control.',
    longDescription: 'A Python pipeline that maintains leaderboards for Lichess bots across bullet, blitz, rapid, classical, chess960, and variants.',
    startDate: '2023-06',
    status: 'archived',
    category: 'ml-data',
    techStack: ['Python'],
    skills: ['python'],
    image: '/projects/lichess_bot_leaderboards.jpg',
    github: 'https://github.com/lightningbolts/Lichess-Bot-Leaderboards',
    featured: false,
  },
  {
    id: 'taipan-server',
    title: 'Taipan-Server',
    tagline: 'game backend plumbing',
    description: 'A Kotlin game server fork in the Taipan ecosystem.',
    longDescription: 'A Kotlin and Gradle server fork in the Taipan-Fusion lineage, covering game backend plumbing and networking.',
    startDate: '2023-06',
    status: 'archived',
    category: 'systems',
    techStack: ['Kotlin', 'Gradle'],
    skills: ['kotlin'],
    image: '/projects/taipan_server.png',
    github: 'https://github.com/lightningbolts/Taipan-Server',
    featured: false,
  },
  {
    id: 'math-bot',
    title: 'Discord Math Bot',
    tagline: 'math in the chat',
    description: 'A Discord bot with slash commands for math utilities.',
    longDescription: 'A Node.js Discord bot with slash commands, modular commands and events, and deploy scripts.',
    startDate: '2022-08',
    status: 'archived',
    category: 'tools',
    techStack: ['JavaScript', 'Node.js', 'Discord.js'],
    skills: ['typescript'],
    image: '/projects/math_bot.jpg',
    github: 'https://github.com/lightningbolts/mathBot',
    featured: false,
  },
  {
    id: 'math-bot-server',
    title: 'Discord Math Bot Server',
    tagline: 'the bot’s backend',
    description: 'A Python companion server for the math bot.',
    longDescription: 'Lightweight Python server-side logic supporting the Discord math bot, kept separate from the client.',
    startDate: '2022-09',
    status: 'archived',
    category: 'tools',
    techStack: ['Python'],
    skills: ['python'],
    image: '/projects/math_bot_server.png',
    github: 'https://github.com/lightningbolts/mathBotServer',
    featured: false,
  },
  {
    id: 'calculus-calculator',
    title: 'Calculus Calculator',
    tagline: 'derivatives in the browser',
    description: 'A browser differential calculator with symbolic parsing and Desmos graphing notes.',
    longDescription: 'Expression input with LaTeX-style guidance, trig and ln support, and notes on graphing behavior.',
    startDate: '2021-11',
    status: 'archived',
    category: 'tools',
    techStack: ['JavaScript', 'HTML', 'CSS'],
    skills: ['typescript'],
    image: '/projects/calculus_calculator.jpg',
    github: 'https://github.com/lightningbolts/Calculus_Calculator',
    demo: 'https://lightningbolts.github.io/Calculus_Calculator/',
    featured: false,
  },
  {
    id: 'voice-interval-counter',
    title: 'Voice Interval Counter',
    tagline: 'counts out loud',
    description: 'A text-to-speech interval counter in the browser.',
    longDescription: 'Interval counting with the Web Speech API: pick voice, volume, rate, and pitch; start, pause, resume, and reset.',
    startDate: '2021-10',
    status: 'archived',
    category: 'tools',
    techStack: ['JavaScript', 'HTML', 'CSS', 'Web Speech API'],
    skills: ['typescript'],
    image: '/projects/voice_interval_counter.jpg',
    github: 'https://github.com/lightningbolts/VoiceIntervalCounter',
    demo: 'https://lightningbolts.github.io/VoiceIntervalCounter/',
    featured: false,
  },
  {
    id: 'snake-game',
    title: 'Snake Game',
    tagline: 'where it started',
    description: 'Classic snake with custom colors and grid sizes.',
    longDescription: 'A browser snake game with customizable board and snake colors, selectable grid sizes, and score tracking.',
    startDate: '2021-05',
    status: 'archived',
    category: 'games',
    techStack: ['JavaScript', 'HTML', 'CSS'],
    skills: ['typescript'],
    image: '/projects/snake_game.jpg',
    github: 'https://github.com/lightningbolts/Snake-Game',
    demo: 'https://lightningbolts.github.io/Snake-Game/',
    featured: false,
  },
]

// ---------- helpers ----------

export const featuredProjects = projects.filter((p) => p.featured)

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id)
}

export function projectsByDate(list: Project[] = projects): Project[] {
  return [...list].sort((a, b) => (b.startDate ?? '0000').localeCompare(a.startDate ?? '0000'))
}

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']

/** "2025-10" → "OCT 2025" */
export function formatMonth(value?: string): string {
  if (!value) return ''
  const [year, month] = value.split('-')
  const index = Number(month) - 1
  return `${MONTHS[index] ?? ''} ${year}`.trim()
}

export const categoryLabels: Record<ProjectCategory, string> = {
  web: 'Web',
  mobile: 'Mobile',
  'ml-data': 'ML / Data',
  systems: 'Systems',
  games: 'Games',
  tools: 'Tools',
}

export const accentVar: Record<Accent, string> = {
  moss: 'var(--accent-moss)',
  glacier: 'var(--accent-glacier)',
  granite: 'var(--accent-granite)',
  ember: 'var(--accent-ember)',
  dusk: 'var(--accent-dusk)',
}
