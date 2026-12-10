// `npm run build` əvvəli: buraxılışdan əvvəl unudula biləcək şeylər haqqında xəbərdarlıq (build-i dayandırmır).
import { readFileSync, readdirSync, existsSync } from 'node:fs'

const read = (f) => (existsSync(f) ? readFileSync(f, 'utf8') : '')
const env = read('.env.production') + read('.env.local') + read('.env')
const warn = (m) => console.warn(`\x1b[33m⚠ ${m}\x1b[0m`)

if (!process.env.NEXT_PUBLIC_SITE_URL && !/NEXT_PUBLIC_SITE_URL=\S+/.test(env))
  warn('NEXT_PUBLIC_SITE_URL boşdur: canonical, hreflang, sitemap.xml və sosial önizləmə yaranmır (.env.production yaradın, bax .env.example).')
if (/name: ''/.test(read('src/data/staff.js')))
  warn("src/data/staff.js: kollektivdə boş ad (name: '') var.")
if (read('src/data/contact.js').includes('// TODO: dəqiq ünvanla əvəz edin'))
  warn('src/data/contact.js: mapQuery dəqiq ünvanla əvəz olunmayıb (xəritə və yol göstərişi buna baxır).')
const g = 'public/gallery'
if (!(existsSync(g) && readdirSync(g, { recursive: true }).some((f) => /\.(jpe?g|png|webp|avif|gif|mp4|webm|mov|m4v)$/i.test(f))))
  warn('Qalereya boşdur: public/gallery/<albom>/ qovluqlarına şəkil və video əlavə edin.')
