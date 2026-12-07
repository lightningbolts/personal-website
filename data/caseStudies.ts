// Case-study content for /projects/[id]. Facts come from each project's README or spec.
// "differently" (what I'd do differently) is personal reflection and stays empty until
// Kairui writes it; the page hides empty sections.

export interface Decision {
  title: string
  why: string
}

export interface CaseStudy {
  projectId: string
  problem: string
  constraints: string[]
  decisions: Decision[]
  differently: string[]
}

export const caseStudies: CaseStudy[] = [
  {
    projectId: 'click',
    problem:
      'Most social apps optimize for time on a feed. Click goes the other way: it turns brief in-person encounters into lasting connections, which means the app has to know, with some confidence, that people were actually together.',
    constraints: [
      'Three platforms (Android, iOS, web) for a 7-person team.',
      'Operating systems restrict proximity APIs, so the OS can’t be the source of truth for who was in the room.',
      'Group connections need to be checked quickly, even when several people tap at once.',
    ],
    decisions: [
      {
        title: 'Three corroborating signals instead of one',
        why: 'Bluetooth passes through walls, GPS drifts indoors, and ultrasound only works at short range. Requiring all three to agree gives a much stronger “same room” signal than any one of them.',
      },
      {
        title: 'A native Swift 6 rewrite for iOS',
        why: 'The iOS client moved from the Kotlin Multiplatform target to a native SwiftUI app built for iOS 18.2+, while keeping existing sessions (via a Keychain migration), encrypted chat history, the App Clip, and the notification extension.',
      },
      {
        title: 'Clique checks as one indexed lookup',
        why: 'Confirming that 3+ people all verified each other is a complete-subgraph check. Storing verified edges as arrays with a Postgres GIN index turns it into one array-containment query instead of a graph crawl.',
      },
      {
        title: 'Auto-archive, not hard expiry',
        why: 'Connections nobody acts on within 48 hours move to an archive instead of being deleted on a timer. It keeps the active view calm without punishing people with countdowns.',
      },
    ],
    differently: [],
  },
  {
    projectId: 'kestrel',
    problem:
      'Advocacy groups and campaigns need to know the moment a bill moves, across every state legislature and Congress. StatePulse, the first version, proved the demand, and also showed what breaks: keyed APIs that could disappear, a timestamp bug that sent false alerts, and mock data on live pages.',
    constraints: [
      'Free data only: bulk files, official feeds, and open-source scrapers run on our own server.',
      'Respect every site’s robots.txt and rate limits.',
      'Alerts have to be trustworthy; a false “new action” alert costs credibility.',
    ],
    decisions: [
      {
        title: 'No paid or keyed dependencies',
        why: 'Every source is free and public. If an optional key is missing, that source is skipped instead of failing, so the product keeps working with its stored history.',
      },
      {
        title: 'Keep every raw payload',
        why: 'Raw responses are stored with a fetch time and hash, so a parser bug is fixed by re-parsing, not by re-crawling a legislature’s website.',
      },
      {
        title: 'One writer per schema',
        why: 'Only the normalizer writes bills and the event log. Every alert and dashboard traces back to one code path, which is what rules out the StatePulse class of false alerts.',
      },
      {
        title: 'Precomputed reads at the edge',
        why: 'Dashboards read precomputed tables and public bill pages are cached at the edge, so the web app stays fast and cheap even on a small database.',
      },
    ],
    differently: [],
  },
  {
    projectId: 'wheres-that-baseball',
    problem:
      'Watching a live game, you can see the count but not what it means. Where’s That Baseball adds live at-bat outcome probabilities, spray charts for every ballpark, and 3D hit paths alongside the pitch-by-pitch feed.',
    constraints: [
      'Live data arrives as polled feeds from the public MLB Stats API.',
      'The model service runs on a free tier, so it can be slow to wake up.',
      'Season-long spray data is large, and the site deploys on Vercel.',
    ],
    decisions: [
      {
        title: 'Go for polling, Python for models',
        why: 'A small Go worker handles the always-on polling loop; scikit-learn models live in a separate Python service with /predict and /predict_steal endpoints. Each side uses the tool that fits it.',
      },
      {
        title: 'Push updates over Realtime',
        why: 'Predictions are written to Postgres and streamed to the browser over Supabase Realtime, so clients don’t poll the API themselves.',
      },
      {
        title: 'Call the model directly from the browser',
        why: 'Cold starts on the free-tier model host can exceed Vercel’s proxy timeout, so the browser can call the model service directly.',
      },
      {
        title: 'Cap the spray data',
        why: 'Uncapped season JSON broke deploys, so ballpark and player hit data is size-limited, which also keeps it cheap to load on phones.',
      },
    ],
    differently: [],
  },
]

export function getCaseStudy(projectId: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.projectId === projectId)
}
