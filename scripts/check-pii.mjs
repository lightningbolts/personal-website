#!/usr/bin/env node
// Fails the build if anything that looks like a phone number would be published.
// Runs automatically before `npm run build` (see "prebuild" in package.json).
//
// - Text files under the scanned folders are searched for phone-number patterns.
// - PDFs can't be read reliably without extra tooling, so each PDF in public/ must be
//   listed in scripts/pii-checked-pdfs.json with its SHA-256. Add an entry only after
//   you have opened the PDF and confirmed it has no phone number. Changing the file
//   changes its hash, so a new upload must be checked again.

import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs'
import { join, extname, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(fileURLToPath(import.meta.url), '..', '..')
const scanDirs = ['app', 'components', 'config', 'data', 'content', 'lib', 'public']
const textExts = new Set([
  '.ts', '.tsx', '.js', '.jsx', '.mjs', '.json', '.md', '.mdx',
  '.txt', '.html', '.css', '.svg', '.webmanifest', '.xml',
])
// US-style numbers: 206-555-0123, (206) 555 0123, 206.555.0123, +1 206 555 0123
const phonePattern = /(?:\+?1[\s.-]?)?\(?\b\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}\b/g

const allowlistPath = join(root, 'scripts', 'pii-checked-pdfs.json')
const checkedPdfs = existsSync(allowlistPath)
  ? JSON.parse(readFileSync(allowlistPath, 'utf8'))
  : {}

const problems = []

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    const stat = statSync(full)
    if (stat.isDirectory()) {
      walk(full)
      continue
    }
    const rel = relative(root, full)
    const ext = extname(name).toLowerCase()
    if (ext === '.pdf') {
      const hash = createHash('sha256').update(readFileSync(full)).digest('hex')
      if (checkedPdfs[rel] !== hash) {
        problems.push(
          `${rel}: PDF not confirmed phone-free. Check it, then add "${rel}": "${hash}" to scripts/pii-checked-pdfs.json`,
        )
      }
      continue
    }
    if (!textExts.has(ext)) continue
    const lines = readFileSync(full, 'utf8').split('\n')
    lines.forEach((line, i) => {
      for (const match of line.matchAll(phonePattern)) {
        problems.push(`${rel}:${i + 1}: looks like a phone number ("${match[0]}")`)
      }
    })
  }
}

for (const dir of scanDirs) {
  const full = join(root, dir)
  if (existsSync(full)) walk(full)
}

if (problems.length > 0) {
  console.error('check-pii: possible personal data would be published:\n')
  for (const p of problems) console.error(`  ${p}`)
  console.error('\nRemove it (never publish a phone number) and run the build again.')
  process.exit(1)
}

console.log('check-pii: no phone numbers found.')
