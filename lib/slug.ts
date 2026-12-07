import type { ReactNode } from 'react'
import { isValidElement } from 'react'

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

export function nodeText(node: ReactNode): string {
  if (node == null || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(nodeText).join('')
  if (isValidElement<{ children?: ReactNode }>(node)) return nodeText(node.props.children)
  return ''
}

export interface TocEntry {
  id: string
  text: string
  depth: 2 | 3
}

// Pull H1–H3 headings out of markdown (ignoring fenced code) for the table of contents.
// MDX H1s render as H2 on the post page, so they count as depth 2.
export function extractToc(markdown: string): TocEntry[] {
  const entries: TocEntry[] = []
  let inFence = false
  for (const line of markdown.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence
      continue
    }
    if (inFence) continue
    const m = /^(#{1,3})\s+(.+?)\s*#*\s*$/.exec(line)
    if (!m) continue
    const text = m[2].replace(/[*_`]/g, '').replace(/\[(.+?)\]\(.+?\)/g, '$1')
    entries.push({ id: slugify(text), text, depth: m[1].length === 3 ? 3 : 2 })
  }
  return entries
}
