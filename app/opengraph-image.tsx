import { ogCard, ogSize } from '@/lib/og'

export const size = ogSize
export const contentType = 'image/png'
export const alt = 'Kairui Cheng: field station'

export default function Image() {
  return ogCard({
    eyebrow: 'Field station · Seattle',
    title: 'Kairui Cheng',
    subtitle: 'CS & Applied Math at UW. Co-founder of Click. I build software for the physical world.',
  })
}
