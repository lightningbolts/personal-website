// Shared motion tokens. Use these instead of one-off durations and easings.

export const ease = [0.22, 1, 0.36, 1] as const

export const duration = {
  fast: 0.18,
  base: 0.4,
  slow: 0.7,
} as const

export type MotionSetting = 'on' | 'off'

export const MOTION_STORAGE_KEY = 'motion'

// Runs before React hydrates (inlined in app/layout.tsx) so CSS sees the right
// data-motion value on first paint. Saved choice wins; otherwise follow the OS.
export const motionInitScript = `(function(){try{var s=localStorage.getItem('${MOTION_STORAGE_KEY}');var m=s==='on'||s==='off'?s:(window.matchMedia('(prefers-reduced-motion: reduce)').matches?'off':'on');document.documentElement.dataset.motion=m}catch(e){}})()`
