// Qalereya: public/gallery/<albom>/ qovluqlarındakı faylları build zamanı oxuyur (server tərəfi).
// Şəkil: .jpg .png .webp .avif .gif   Video: .mp4 .webm .mov .m4v   Fayllar ad üzrə (1, 2, 10...) sıralanır.
import { readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { ALBUMS } from '@/data/albums'

const MEDIA = /\.(jpe?g|png|webp|avif|gif|mp4|webm|mov|m4v)$/i
const VIDEO = /\.(mp4|webm|mov|m4v)$/i
const collator = new Intl.Collator(undefined, { numeric: true })

export function getAlbums(root = join(process.cwd(), 'public', 'gallery')) {
  return ALBUMS.map((a) => {
    const dir = join(root, a.slug)
    const files = existsSync(dir) ? readdirSync(dir).filter((f) => MEDIA.test(f)).sort(collator.compare) : []
    return {
      ...a,
      items: files.map((f) => ({ type: VIDEO.test(f) ? 'video' : 'photo', src: `/gallery/${a.slug}/${encodeURIComponent(f)}` })),
    }
  })
}
