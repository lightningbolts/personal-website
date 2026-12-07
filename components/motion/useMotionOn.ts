'use client'

import { useMotionPreference } from '@/components/MotionPreference'

/** True unless the visitor (or their OS) has turned motion off. */
export function useMotionOn(): boolean {
  return useMotionPreference().motion === 'on'
}
