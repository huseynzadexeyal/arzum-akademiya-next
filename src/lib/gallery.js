// Qalereya: public/gallery/<albom>/ qovluqlarındakı faylları build zamanı oxuyur (server tərəfi).
// Şəkil: .jpg .png .webp .avif .gif   Video: .mp4 .webm .mov .m4v   Fayllar ad üzrə (1, 2, 10...) sıralanır.
// Videonun üz şəkli: 3.mp4 → 3.poster.jpg (ayrıca şəkil kimi göstərilmir).
import { readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { ALBUMS } from '@/data/albums'
import { LARGE, OPT_DIR, PHOTO, POSTER, THUMB, VIDEO, optPath } from '../../scripts/media.mjs'

const collator = new Intl.Collator(undefined, { numeric: true })
const url = (...parts) => `/gallery/${parts.map(encodeURIComponent).join('/')}`

// Element: { type: 'photo' | 'video', src, thumb? }
//   src   — tam ekran üçün fayl (şəkildə 1600px WebP), thumb — kiçik şəkil (480px WebP); videoda əlavə `poster`.
//   WebP hələ yaranmayıbsa (scripts/images.mjs işləməyib) orijinal fayl göstərilir.
export function getAlbums(root = join(process.cwd(), 'public', 'gallery')) {
  const sized = (slug, file, size) => {
    const opt = optPath(slug, file, size)
    return existsSync(join(root, OPT_DIR, opt)) ? url(OPT_DIR, ...opt.split('/')) : url(slug, file)
  }
  return ALBUMS.map((a) => {
    const dir = join(root, a.slug)
    const files = existsSync(dir) ? readdirSync(dir).sort(collator.compare) : []
    const posters = new Map(files.filter((f) => POSTER.test(f)).map((f) => [f.replace(POSTER, '').toLowerCase(), f]))
    const items = []
    for (const f of files) {
      if (VIDEO.test(f)) {
        const poster = posters.get(f.replace(VIDEO, '').toLowerCase())
        items.push({
          type: 'video', src: url(a.slug, f),
          ...(poster && { thumb: sized(a.slug, poster, THUMB), poster: sized(a.slug, poster, LARGE) }),
        })
      } else if (PHOTO.test(f) && !POSTER.test(f)) {
        items.push({ type: 'photo', src: sized(a.slug, f, LARGE), thumb: sized(a.slug, f, THUMB) })
      }
    }
    return { ...a, items }
  })
}
