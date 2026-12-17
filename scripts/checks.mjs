// `npm run build` əvvəli: buraxılışdan əvvəl unudula biləcək şeylər haqqında xəbərdarlıq (build-i dayandırmır).
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { GALLERY, MAX_VIDEO_MB, OPT_DIR, PHOTO, VIDEO } from './media.mjs'

const read = (f) => (existsSync(f) ? readFileSync(f, 'utf8') : '')
const env = read('.env.production') + read('.env.local') + read('.env')
const warn = (m) => console.warn(`\x1b[33m⚠ ${m}\x1b[0m`)

// Vercel-də ünvan avtomatik götürülür (next.config.mjs)
if (!process.env.NEXT_PUBLIC_SITE_URL && !process.env.VERCEL_PROJECT_PRODUCTION_URL && !/NEXT_PUBLIC_SITE_URL=\S+/.test(env))
  warn('NEXT_PUBLIC_SITE_URL boşdur: canonical, hreflang, sitemap.xml və sosial önizləmə yaranmır (Vercel-də avtomatikdir; başqa hostinqdə .env.production yaradın).')
if (/name: ''/.test(read('src/data/staff.js')))
  warn("src/data/staff.js: kollektivdə boş ad (name: '') var.")
if (read('src/data/contact.js').includes('// TODO: dəqiq ünvanla əvəz edin'))
  warn('src/data/contact.js: mapQuery dəqiq ünvanla əvəz olunmayıb (xəritə və yol göstərişi buna baxır).')

let media = 0
const albums = existsSync(GALLERY) ? readdirSync(GALLERY, { withFileTypes: true }) : []
for (const album of albums) {
  if (!album.isDirectory() || album.name === OPT_DIR) continue
  const files = readdirSync(join(GALLERY, album.name)).filter((f) => !f.startsWith('.'))
  for (const f of files) {
    const at = `${GALLERY}/${album.name}/${f}`
    if (PHOTO.test(f)) { media++; continue }
    if (!VIDEO.test(f)) { warn(`${at}: bu format saytda görünmür (iPhone .heic şəklini .jpg kimi saxlayın).`); continue }
    media++
    const mb = statSync(join(GALLERY, album.name, f)).size / 1048576
    if (mb > MAX_VIDEO_MB) warn(`${at}: ${mb.toFixed(0)} MB. Telefonda gec açılar, ${MAX_VIDEO_MB} MB-dan az olana qədər sıxın.`)
    if (/\.(mov|m4v)$/i.test(f)) warn(`${at}: .mov/.m4v bir çox Android telefonda açılmır, .mp4 (H.264) formatına çevirin.`)
    const name = f.replace(VIDEO, '').toLowerCase()
    if (!files.some((p) => p.toLowerCase().startsWith(`${name}.poster.`))) warn(`${at}: üz şəkli yoxdur (${f.replace(VIDEO, '')}.poster.jpg əlavə edin).`)
  }
}
if (!media) warn('Qalereya boşdur: public/gallery/<albom>/ qovluqlarına şəkil və video əlavə edin.')
