'use client'

import { useId, useRef } from 'react'

export interface TabItem {
  id: string
  label: React.ReactNode
  content: React.ReactNode
}

interface TabsProps {
  items: TabItem[]
  /** Accessible name for the tab list */
  label: string
  value: string
  onChange: (id: string) => void
  /** 'brackets' = [ Overview ] style; 'segment' = joined segmented control */
  variant?: 'brackets' | 'segment'
  accent?: string
  className?: string
  panelClassName?: string
}

// WAI-ARIA tabs: arrow keys move between tabs, Home/End jump to the ends,
// and only the active tab is in the tab order.
export function Tabs({
  items,
  label,
  value,
  onChange,
  variant = 'brackets',
  accent = 'var(--accent)',
  className,
  panelClassName,
}: TabsProps) {
  const baseId = useId()
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.id === value),
  )

  function focusTab(index: number) {
    const next = (index + items.length) % items.length
    onChange(items[next].id)
    refs.current[next]?.focus()
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault()
      focusTab(index + 1)
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault()
      focusTab(index - 1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      focusTab(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      focusTab(items.length - 1)
    }
  }

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={label}
        className={
          variant === 'segment'
            ? 'inline-flex flex-wrap border border-border'
            : 'flex flex-wrap gap-x-4 gap-y-2'
        }
      >
        {items.map((item, index) => {
          const selected = index === activeIndex
          return (
            <button
              key={item.id}
              ref={(el) => {
                refs.current[index] = el
              }}
              role="tab"
              type="button"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(item.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={
                variant === 'segment'
                  ? `label-mono px-3 py-1.5 transition-colors ${
                      selected ? 'text-on-accent' : 'text-muted hover:text-foreground'
                    } ${index > 0 ? 'border-l border-border' : ''}`
                  : `label-mono py-1 transition-colors ${
                      selected ? 'text-foreground' : 'text-muted hover:text-foreground'
                    }`
              }
              style={variant === 'segment' && selected ? { backgroundColor: accent } : undefined}
            >
              {variant === 'brackets' ? (
                <>
                  <span aria-hidden style={selected ? { color: accent } : undefined}>
                    [
                  </span>{' '}
                  {item.label}{' '}
                  <span aria-hidden style={selected ? { color: accent } : undefined}>
                    ]
                  </span>
                </>
              ) : (
                item.label
              )}
            </button>
          )
        })}
      </div>

      {items.map((item, index) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`${baseId}-panel-${item.id}`}
          aria-labelledby={`${baseId}-tab-${item.id}`}
          hidden={index !== activeIndex}
          tabIndex={0}
          className={`focus-visible:outline-offset-4 ${panelClassName ?? ''}`}
        >
          {item.content}
        </div>
      ))}
    </div>
  )
}
