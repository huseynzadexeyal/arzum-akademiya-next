// CSP barmaq izlərinin hesablanması (scripts/csp.mjs istifadə edir, test: scripts/csp.test.mjs).
import { createHash } from 'node:crypto'

// <script> (src-siz, JS tipli). JSON-LD (application/ld+json) və JSON icra olunmur — CSP-yə aid deyil.
const INLINE = /<script(?![^>]*\bsrc=)(?![^>]*type="application\/(?:ld\+)?json")[^>]*>([\s\S]*?)<\/script>/g

export const sha256 = (code) => `'sha256-${createHash('sha256').update(code, 'utf8').digest('base64')}'`

// HTML-ə <meta http-equiv="Content-Security-Policy"> əlavə edir (artıq varsa dəyişmir)
export function addCsp(html) {
  if (html.includes('http-equiv="Content-Security-Policy"')) return html
  const hashes = new Set()
  for (const [, code] of html.matchAll(INLINE)) if (code) hashes.add(sha256(code))
  const csp = [`script-src 'self' ${[...hashes].join(' ')}`.trim(), "object-src 'none'", "base-uri 'self'"].join('; ')
  return html.replace(/<head([^>]*)>/, `<head$1><meta http-equiv="Content-Security-Policy" content="${csp}"/>`)
}
