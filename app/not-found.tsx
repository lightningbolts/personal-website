import type { Metadata } from 'next'
import { OffTheMap } from '@/components/OffTheMap'

export const metadata: Metadata = {
  title: 'Off the map',
  robots: { index: false },
}

export default function NotFound() {
  return <OffTheMap />
}
