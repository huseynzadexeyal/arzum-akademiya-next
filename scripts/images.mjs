// Kollektiv şəkillərindən saytın işlətdiyi WebP versiyalarını yaradır:
//   public/photos/staff/ad.jpg  →  ad-400.webp (kart)  +  ad-800.webp (böyük baxış)
// `npm run dev` və `npm run build` əvvəli avtomatik işləyir; yalnız yeni/dəyişmiş şəkilləri emal edir.
// Əl ilə: npm run images
import { readdir, stat } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'

const DIR = 'public/photos/staff'
const SIZES = [400, 800]
const SRC = /\.(jpe?g|png)$/i

const mtime = (p) => stat(p).then((s) => s.mtimeMs, () => 0)

let made = 0
for (const file of await readdir(DIR)) {
  if (!SRC.test(file)) continue
  const src = join(DIR, file)
  const base = src.replace(SRC, '')
  const srcTime = await mtime(src)
  for (const w of SIZES) {
    const out = `${base}-${w}.webp`
    if ((await mtime(out)) >= srcTime) continue // artıq var və təzədir
    await sharp(src).rotate().resize({ width: w, height: w, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 78, effort: 6 }).toFile(out) // .rotate(): EXIF istiqaməti; metadata (GPS) yazılmır
    made++
  }
}
console.log(made ? `images: ${made} WebP yaradıldı` : 'images: hamısı hazırdır')
