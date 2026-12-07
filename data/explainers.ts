// Deep survey explainers (docs/website-upgrade-spec.md §5.5).
// Each answers one technical question in four steps over a highlighted diagram.

import type { Accent, Architecture, ExplainerId } from '@/data/projects'
import { getProject } from '@/data/projects'

export interface ExplainerStep {
  title: string
  body: string
  /** Node ids and edge ids ("from-to") to highlight */
  highlight: string[]
}

export interface Explainer {
  id: ExplainerId
  projectId: string
  tabLabel: string
  question: string
  accent: Accent
  architecture: Architecture
  steps: ExplainerStep[]
  tryLabel: string
  /** Shown under the steps; keep it honest about limits */
  footnote?: string
  /** "What I learned" bullets. Hidden while empty; Kairui writes these. */
  learned: string[]
}

const clickArchitecture: Architecture = {
  nodes: [
    { id: 'ble', label: 'Bluetooth LE', sublabel: 'near, even through walls', col: 0, row: 0 },
    { id: 'ultra', label: 'Ultrasonic', sublabel: '18.5 kHz · same room', col: 1, row: 0 },
    { id: 'gps', label: 'Progressive GPS', sublabel: 'same building', col: 2, row: 0 },
    { id: 'edge', label: 'Edge Functions', sublabel: 'do all three agree?', col: 1, row: 1 },
    { id: 'db', label: 'Postgres', sublabel: 'GIN clique lookup', col: 1, row: 2 },
    { id: 'chat', label: 'Group chat', sublabel: 'verified clique', col: 1, row: 3 },
  ],
  edges: [
    { from: 'ble', to: 'edge' },
    { from: 'ultra', to: 'edge' },
    { from: 'gps', to: 'edge' },
    { from: 'edge', to: 'db', label: 'multi-tap' },
    { from: 'db', to: 'chat' },
  ],
}

export const explainers: Explainer[] = [
  {
    id: 'click',
    projectId: 'click',
    tabLabel: 'Click · same-room proof',
    question: 'How do two phones prove they’re in the same room?',
    accent: 'moss',
    architecture: clickArchitecture,
    steps: [
      {
        title: 'Bluetooth says “near”',
        body: 'Bluetooth Low Energy advertising tells each phone the other is close. But radio passes through walls, so “close” could mean the apartment next door.',
        highlight: ['ble'],
      },
      {
        title: 'Sound says “this room”',
        body: 'Each phone plays an 18.5 kHz chirp that most people can’t hear and listens for the other’s. Sound mostly stops at walls, and that is exactly why it’s useful here.',
        highlight: ['ultra'],
      },
      {
        title: 'GPS rules out look-alikes',
        body: 'High-accuracy GPS, refined over the handshake window, rules out a matching room in a different building.',
        highlight: ['gps'],
      },
      {
        title: 'Agreement, then cliques',
        body: 'Confidence rises only when all three signals agree. When three or more people tap at once, the backend confirms everyone verified everyone with a single indexed array-containment lookup in Postgres, instead of crawling a graph.',
        highlight: ['ble', 'ultra', 'gps', 'edge', 'db', 'chat', 'ble-edge', 'ultra-edge', 'gps-edge', 'edge-db', 'db-chat'],
      },
    ],
    tryLabel: 'Run the handshake',
    footnote: 'The signals are corroborating evidence that phones shared a space, not a cryptographic proof.',
    learned: [],
  },
  {
    id: 'kestrel',
    projectId: 'kestrel',
    tabLabel: 'Kestrel · 50 legislatures → 1 alert',
    question: 'How do 50 legislatures and Congress become one alert you can trust?',
    accent: 'glacier',
    architecture: getProject('kestrel')!.architecture!,
    steps: [
      {
        title: 'Free, public sources only',
        body: 'Every source is a bulk file, an official feed, or an open-source scraper we run ourselves. StatePulse, the first version, depended on keyed APIs; Kestrel never pays for or relies on one. Washington is polled every 2 minutes in session, other states every 6 hours.',
        highlight: ['scrapers', 'wa', 'congress'],
      },
      {
        title: 'Keep the raw payload',
        body: 'Every raw response is stored with its fetch time and a hash. A parser bug means re-parsing what we already have, never re-crawling a legislature’s website.',
        highlight: ['raw', 'scrapers-raw', 'wa-raw', 'congress-raw'],
      },
      {
        title: 'One writer',
        body: 'Exactly one code path, the normalizer, writes bills and the event log. Every alert and dashboard traces back to it. This is the fix for the StatePulse timestamp bug that sent false “new action” alerts.',
        highlight: ['raw', 'normalizer', 'raw-normalizer'],
      },
      {
        title: 'Fast, honest reads',
        body: 'Alerts fan out from the event log, dashboards read precomputed tables, and public bill pages are cached at the edge. No mock data on live pages, ever.',
        highlight: ['normalizer', 'alerts', 'site', 'normalizer-alerts', 'normalizer-site'],
      },
    ],
    tryLabel: 'Replay a bill',
    learned: [],
  },
  {
    id: 'wtbb',
    projectId: 'wheres-that-baseball',
    tabLabel: 'WTBB · pitch → probability',
    question: 'How does a pitch become a probability in seconds?',
    accent: 'ember',
    architecture: getProject('wheres-that-baseball')!.architecture!,
    steps: [
      {
        title: 'Poll',
        body: 'A Go worker finds today’s live games from the MLB schedule and polls each game feed every few seconds.',
        highlight: ['ingestor', 'mlb', 'ingestor-mlb'],
      },
      {
        title: 'Predict',
        body: 'The game state goes to scikit-learn models that return probabilities for eleven at-bat outcomes, from strikeout to sac bunt, plus a separate model for steal attempts and success.',
        highlight: ['ingestor', 'ml', 'ingestor-ml'],
      },
      {
        title: 'Store',
        body: 'Predictions are written to Supabase Postgres. A scheduled Edge Function keeps the game schedule in sync.',
        highlight: ['ingestor', 'db', 'ingestor-db'],
      },
      {
        title: 'Stream and draw',
        body: 'The web app receives updates over Supabase Realtime and draws probability bars, ballpark spray charts, and 3D hit paths.',
        highlight: ['db', 'web', 'db-web'],
      },
    ],
    tryLabel: 'Call the next pitch',
    footnote:
      'Engineering notes: the free-tier ML host can cold-start slower than Vercel’s proxy timeout, so the browser calls the model service directly. Season spray data is size-capped because uncapped JSON broke deploys.',
    learned: [],
  },
]

export function getExplainer(id: ExplainerId): Explainer | undefined {
  return explainers.find((e) => e.id === id)
}
