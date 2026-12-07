'use client'

import { useEffect, useState } from 'react'

// Count selector for Where's That Baseball. Reads probabilities from
// public/explainers/wtbb-probabilities.json. That file says whether its numbers are
// illustrative or exported from the real model ("source"), and the UI labels them.

interface ProbabilityFile {
  source: 'illustrative' | 'model'
  note: string
  outcomes: string[]
  probabilities: Record<string, number[]>
}

export function PitchCaller() {
  const [data, setData] = useState<ProbabilityFile | null>(null)
  const [error, setError] = useState(false)
  const [balls, setBalls] = useState(0)
  const [strikes, setStrikes] = useState(0)
  const [runner, setRunner] = useState(false)

  useEffect(() => {
    fetch('/explainers/wtbb-probabilities.json')
      .then((r) => r.json())
      .then(setData)
      .catch(() => setError(true))
  }, [])

  if (error) return <p className="text-muted">Couldn’t load the sample data.</p>
  if (!data) return <p className="label-mono text-muted">Loading…</p>

  const probs = data.probabilities[`${balls}-${strikes}-${runner ? 'on' : 'empty'}`] ?? []
  const max = Math.max(...probs)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end gap-6">
        <fieldset>
          <legend className="label-mono text-faint">Balls</legend>
          <div className="mt-2 inline-flex border border-border">
            {[0, 1, 2, 3].map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={balls === n}
                onClick={() => setBalls(n)}
                className={`label-mono w-10 py-1.5 ${balls === n ? 'bg-ember text-on-accent' : 'text-muted'}`}
              >
                {n}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="label-mono text-faint">Strikes</legend>
          <div className="mt-2 inline-flex border border-border">
            {[0, 1, 2].map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={strikes === n}
                onClick={() => setStrikes(n)}
                className={`label-mono w-10 py-1.5 ${strikes === n ? 'bg-ember text-on-accent' : 'text-muted'}`}
              >
                {n}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="label-mono flex items-center gap-2 pb-1.5 text-muted">
          <input type="checkbox" checked={runner} onChange={(e) => setRunner(e.target.checked)} className="accent-[var(--accent-ember)]" />
          Runner on first
        </label>
        <p className="label-mono pb-1.5 text-foreground">
          Count {balls}–{strikes}
        </p>
      </div>

      <table className="w-full text-sm">
        <caption className="label-mono pb-2 text-left text-faint">At-bat outcome probabilities</caption>
        <tbody>
          {data.outcomes.map((name, i) => (
            <tr key={name}>
              <th scope="row" className="w-32 py-1 pr-3 text-left font-normal text-muted">
                {name}
              </th>
              <td className="py-1">
                <div className="flex items-center gap-3">
                  <div className="h-2.5 flex-1 bg-border">
                    <div
                      className="h-2.5 bg-ember transition-[width] duration-300"
                      style={{ width: `${max ? (probs[i] / max) * 100 : 0}%` }}
                    />
                  </div>
                  <span className="label-mono w-14 text-right text-foreground">{(probs[i] * 100).toFixed(1)}%</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="text-xs text-faint">
        {data.source === 'illustrative'
          ? 'Illustrative numbers to show the interaction, not output from the WTBB model. '
          : 'Sample output exported from the WTBB model, not live. '}
        Not affiliated with MLB; not betting advice. For live predictions, visit{' '}
        <a href="https://www.wtbb.org/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
          wtbb.org
        </a>
        .
      </p>
    </div>
  )
}
