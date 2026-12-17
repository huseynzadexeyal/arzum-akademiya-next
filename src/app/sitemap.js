import { SITE, PATHS } from '@/lib/site'
import { getAlbums } from '@/lib/gallery'
import { getDictionary } from '@/i18n/getDictionary'
import { staff } from '@/data/staff'
import { SHOWS } from '@/data/theatre'

export const dynamic = 'force-static'

const MAX_IMAGES = 1000 // Google-un bir ünvan üçün həddi
const abs = (path) => `${SITE}${path}`

// Google Şəkillər və Videolar üçün: qalereya yalnız klikdən sonra açılır, robot isə klik etmir.
// Ona görə fayllar burada ayrıca sadalanır (yeni şəkil atanda özü əlavə olunur).
function media(lang) {
  const t = getDictionary(lang)
  const albums = getAlbums()
  const images = [
    '/photos/vusal.jpg',
    ...staff.filter((p) => p.photo).map((p) => `/photos/staff/${p.photo.replace(/\.\w+$/, '')}-800.webp`),
    ...albums.flatMap((a) => a.items.filter((x) => x.type === 'photo').map((x) => x.src)),
  ].slice(0, MAX_IMAGES).map(abs)

  const videos = [
    ...SHOWS.map((v, i) => ({ title: `${t.thTales[i][0]}: ${t.thH}`, description: t.thTales[i][1], thumbnail_loc: abs(v.poster), content_loc: abs(v.src) })),
    // Google üz şəkli olmayan videonu qəbul etmir
    ...albums.flatMap((a, k) => a.items.filter((x) => x.type === 'video' && x.poster)
      .map((x) => ({ title: t.albums[k][0], description: `${t.albums[k][1]}. ${t.center}`, thumbnail_loc: abs(x.poster), content_loc: abs(x.src) }))),
  ]
  return { images, videos }
}

// sitemap.xml: hər iki dil səhifəsi, onların əlaqəsi (hreflang), şəkillər və videolar
export default function sitemap() {
  if (!SITE) return []
  const languages = { az: abs(PATHS.az), ru: abs(PATHS.ru), 'x-default': abs(PATHS.az) }
  return Object.entries(PATHS).map(([lang, path]) => ({
    url: abs(path),
    lastModified: new Date(),
    alternates: { languages },
    ...media(lang),
  }))
}
