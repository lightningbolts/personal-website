// Site-wide configuration
export const siteConfig = {
  name: 'Kairui Cheng',
  title: 'Kairui Cheng - Full-Stack Developer, AI Enthusiast, and Alto Saxophonist',
  description:
    'Computer Science student at the University of Washington, passionate about AI systems, full-stack development, creative technology, baseball, running, and hiking.',
  url: 'https://kairuicheng.com',
  ogImage: 'https://kairuicheng.com/og.jpg',
  location: 'Seattle, WA',
  coordinates: '47.65°N 122.31°W',
  // Never add a phone number here or anywhere public (see scripts/check-pii.mjs).
  resumeUrl:
    'https://drive.google.com/file/d/1ngiq1iPajQNEImBeXHI88VnG40mBK1Sy/view?usp=sharing',
  links: {
    github: 'https://github.com/lightningbolts',
    linkedin: 'https://www.linkedin.com/in/kairui-cheng-16247b144/',
    email: 'mailto:timberlake2025@gmail.com',
  },
  author: {
    name: 'Kairui Cheng',
    email: 'timberlake2025@gmail.com',
  },
}

export type SiteConfig = typeof siteConfig
