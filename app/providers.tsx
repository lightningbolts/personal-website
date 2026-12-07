'use client'

import { ThemeProvider } from 'next-themes'
import { MotionPreferenceProvider } from '@/components/MotionPreference'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <MotionPreferenceProvider>{children}</MotionPreferenceProvider>
    </ThemeProvider>
  )
}
