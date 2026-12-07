'use client'

import { MotionConfig } from 'framer-motion'
import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { MotionSetting } from '@/lib/motion'
import { MOTION_STORAGE_KEY } from '@/lib/motion'

interface MotionPreferenceValue {
  motion: MotionSetting
  setMotion: (value: MotionSetting) => void
  toggleMotion: () => void
}

interface MotionPreferenceProviderProps {
  children: React.ReactNode
}

const MotionPreferenceContext = createContext<MotionPreferenceValue | null>(null)

function readInitialSetting(): MotionSetting {
  if (typeof document === 'undefined') return 'on'
  return document.documentElement.dataset.motion === 'off' ? 'off' : 'on'
}

export function MotionPreferenceProvider({ children }: MotionPreferenceProviderProps) {
  const [motion, setMotionState] = useState<MotionSetting>('on')

  // The inline script in app/layout.tsx has already set data-motion; sync to it.
  useEffect(() => {
    setMotionState(readInitialSetting())

    // Follow OS changes only while the visitor hasn't made their own choice.
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event: MediaQueryListEvent) => {
      if (localStorage.getItem(MOTION_STORAGE_KEY)) return
      const next: MotionSetting = event.matches ? 'off' : 'on'
      document.documentElement.dataset.motion = next
      setMotionState(next)
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  const setMotion = useCallback((value: MotionSetting) => {
    document.documentElement.dataset.motion = value
    try {
      localStorage.setItem(MOTION_STORAGE_KEY, value)
    } catch {
      // Storage can be unavailable (private mode); the setting still applies this visit.
    }
    setMotionState(value)
  }, [])

  const toggleMotion = useCallback(() => {
    setMotion(motion === 'on' ? 'off' : 'on')
  }, [motion, setMotion])

  return (
    <MotionPreferenceContext.Provider value={{ motion, setMotion, toggleMotion }}>
      <MotionConfig reducedMotion={motion === 'off' ? 'always' : 'never'}>
        {children}
      </MotionConfig>
    </MotionPreferenceContext.Provider>
  )
}

export function useMotionPreference(): MotionPreferenceValue {
  const value = useContext(MotionPreferenceContext)
  if (!value) {
    throw new Error('useMotionPreference must be used inside MotionPreferenceProvider')
  }
  return value
}
