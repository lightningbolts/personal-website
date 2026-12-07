'use client'

import { useEffect, useRef, useState } from 'react'
import { useMotionPreference } from '@/components/MotionPreference'

// Replays one made-up bill action through two pipelines:
// v1 (StatePulse-style) compares raw timestamp strings, so a re-fetch with a
// different timestamp format looks like a new action and sends a second alert.
// v2 (Kestrel-style) builds a stable identity in the normalizer and deduplicates.

interface Fetch {
  source: string
  raw: string
  timestamp: string
}

const BILL = 'HB 0000 (sample)'
const ACTION = 'Passed House, third reading'
const FETCHES: Fetch[] = [
  { source: 'state feed', raw: `${ACTION}`, timestamp: '2027-02-14T15:02:00-08:00' },
  { source: 'state feed (re-fetch)', raw: `${ACTION}`, timestamp: '02/14/2027 3:02 PM' },
]

const STAGES = ['Fetch', 'Store raw', 'Normalize', 'Alert']

function identity(f: Fetch) {
  // Normalizer: same bill + same action + same calendar day = same event.
  const day = f.timestamp.includes('T') ? f.timestamp.slice(0, 10) : (() => {
    const [m, d, y] = f.timestamp.split(' ')[0].split('/')
    return `${y}-${m}-${d}`
  })()
  return `${BILL}|${f.raw.toLowerCase()}|${day}`
}

export function ReplayBill() {
  const { motion } = useMotionPreference()
  const [version, setVersion] = useState<'v1' | 'v2'>('v1')
  const [stage, setStage] = useState(-1)
  const [fetchIndex, setFetchIndex] = useState(0)
  const [alerts, setAlerts] = useState<string[]>([])
  const timer = useRef<number | null>(null)

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current)
  }, [])

  function run() {
    if (timer.current) window.clearTimeout(timer.current)
    setAlerts([])
    const seen = new Set<string>()
    const out: string[] = []
    const steps: { f: number; s: number }[] = []
    FETCHES.forEach((_, f) => STAGES.forEach((__, s) => steps.push({ f, s })))
    const delay = motion === 'on' ? 420 : 0

    const go = (i: number) => {
      if (i >= steps.length) {
        setStage(-1)
        return
      }
      const { f, s } = steps[i]
      setFetchIndex(f)
      setStage(s)
      if (s === 3) {
        const fetch = FETCHES[f]
        const key = version === 'v1' ? `${BILL}|${fetch.raw}|${fetch.timestamp}` : identity(fetch)
        if (!seen.has(key)) {
          seen.add(key)
          out.push(`${BILL}: ${fetch.raw}${f > 0 && version === 'v1' ? ' (false alert)' : ''}`)
          setAlerts([...out])
        }
      }
      if (delay === 0) go(i + 1)
      else timer.current = window.setTimeout(() => go(i + 1), delay)
    }
    go(0)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-4">
        <div role="radiogroup" aria-label="Pipeline version" className="inline-flex border border-border">
          {(['v1', 'v2'] as const).map((v) => (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={version === v}
              onClick={() => {
                setVersion(v)
                setAlerts([])
              }}
              className={`label-mono px-3 py-1.5 ${version === v ? 'bg-glacier text-on-accent' : 'text-muted'}`}
            >
              {v === 'v1' ? 'v1 StatePulse-style' : 'v2 Kestrel'}
            </button>
          ))}
        </div>
        <button type="button" onClick={run} className="label-mono border border-glacier px-4 py-1.5 text-glacier hover:bg-foreground/5">
          ▶ Replay
        </button>
      </div>

      <div>
        <p className="label-mono text-faint">
          Fetch {fetchIndex + 1} of {FETCHES.length}: <span className="normal-case tracking-normal text-muted">{FETCHES[fetchIndex].timestamp}</span>
        </p>
        <ol className="mt-3 grid grid-cols-4 gap-2">
          {STAGES.map((name, i) => (
            <li
              key={name}
              className={`label-mono border px-2 py-3 text-center transition-colors ${
                stage === i ? 'border-glacier bg-glacier text-on-accent' : 'border-border text-muted'
              }`}
            >
              {name}
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-muted">
          {version === 'v1'
            ? 'v1 treats the raw timestamp as part of the event, so a re-fetch in a different format looks new.'
            : 'v2’s normalizer builds one identity from the bill, the action, and the day, so the re-fetch is recognized as the same event.'}
        </p>
      </div>

      <div>
        <p className="label-mono text-faint">Alerts sent</p>
        <ul aria-live="polite" className="mt-2 min-h-[4.5rem] space-y-2">
          {alerts.length === 0 && <li className="text-sm text-faint">None yet. Press Replay.</li>}
          {alerts.map((a, i) => (
            <li
              key={i}
              className={`label-mono border-l-2 pl-3 normal-case tracking-normal ${a.includes('false') ? 'border-ember text-ember' : 'border-glacier text-foreground'}`}
            >
              🔔 {a}
            </li>
          ))}
        </ul>
      </div>
      <p className="text-xs text-faint">Sample data. The bill and timestamps are made up to show the failure and the fix.</p>
    </div>
  )
}
