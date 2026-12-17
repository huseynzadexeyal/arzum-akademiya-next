// Saytın işlətdiyi yüngül WebP versiyalarını yaradır (orijinal fayllara toxunmur):
//   1) Kollektiv:  public/photos/staff/ad.jpg      →  ad-32.webp (bulanıq fon) + ad-400.webp (kart) + ad-800.webp (böyük baxış)
//      Teatr:      public/videos/ad.jpg            →  ad-32.webp (səhnənin bulanıq fonu) + ad-400.webp (afişa kartı)
//   2) Qalereya:   public/gallery/novruz/1.jpg     →  public/gallery/_opt/novruz/1.jpg-480.webp (kiçik) + ...-1600.webp (böyük)
// Telefondan çıxan 5-8 MB-lıq şəkli olduğu kimi atmaq olar: ziyarətçi yalnız kiçik versiyanı yükləyir.
// Metadata (o cümlədən şəklin çəkildiyi yerin GPS-i) WebP-yə YAZILMIR; orijinallar isə sayta çıxmır (scripts/prune.mjs).
// `npm run dev` və `npm run build` əvvəli avtomatik işləyir; yalnız yeni/dəyişmiş şəkilləri emal edir. Əl ilə: npm run images
import { mkdir, readdir, rm, stat, utimes } from 'node:fs/promises'
import { cpus } from 'node:os'
import { basename, dirname, join } from 'node:path'
import sharp from 'sharp'
import { GALLERY, OPT, OPTIMIZABLE, SIZES, optPath } from './media.mjs'

const STAFF = 'public/photos/staff'
const STAFF_SIZES = [32, 400, 800]
const VIDEOS = 'public/videos' // teatr videolarının üz şəkilləri
const VIDEO_SIZES = [32, 400]

const mtime = (p) => stat(p).then((s) => s.mtimeMs, () => 0)
// Each output carries its source's mtime. "Output is newer" is not enough: Windows keeps the old date when a photo
// is copied, so replacing 1.jpg with an older photo would leave the previous one on the site.
const MTIME_TOLERANCE_MS = 2
const isFresh = (outTime, srcTime) => Math.abs(outTime - srcTime) < MTIME_TOLERANCE_MS
const list = (dir) => readdir(dir, { withFileTypes: true }).catch(() => [])

// [{ src, outs: [[fayl, ölçü], ...], widthOnly }] — widthOnly: portrait posters are sized by width alone
const jobs = []
for (const [dir, sizes, widthOnly] of [[STAFF, STAFF_SIZES, false], [VIDEOS, VIDEO_SIZES, true]]) {
  for (const f of await list(dir)) {
    if (!f.isFile() || !OPTIMIZABLE.test(f.name)) continue
    if (/-\d+\.webp$/i.test(f.name)) continue // öz yaratdığımız fayl
    const src = join(dir, f.name)
    jobs.push({ src, outs: sizes.map((w) => [`${src.replace(OPTIMIZABLE, '')}-${w}.webp`, w]), widthOnly })
  }
}
const expected = new Set() // _opt-da qalmalı olan fayllar
for (const album of await list(GALLERY)) {
  if (!album.isDirectory() || album.name === basename(OPT)) continue
  for (const f of await list(join(GALLERY, album.name))) {
    if (!f.isFile() || !OPTIMIZABLE.test(f.name)) continue
    const outs = SIZES.map((w) => [join(OPT, optPath(album.name, f.name, w)), w])
    outs.forEach(([out]) => expected.add(out))
    jobs.push({ src: join(GALLERY, album.name, f.name), outs })
  }
}

let made = 0
let failed = 0
async function run({ src, outs, widthOnly }) {
  const srcTime = await mtime(src)
  for (const [out, w] of outs) {
    if (isFresh(await mtime(out), srcTime)) continue // artıq var və təzədir
    try {
      await mkdir(dirname(out), { recursive: true })
      // .rotate(): telefonun EXIF istiqaməti tətbiq olunur (şəkil yan çevrilməsin)
      await sharp(src).rotate().resize({ width: w, height: widthOnly ? undefined : w, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: w >= 1600 ? 80 : 78, effort: 4 }).toFile(out)
      await utimes(out, srcTime / 1000, srcTime / 1000)
      made++
    } catch (err) { // bir korlanmış şəkil bütün build-i dayandırmasın
      failed++
      await rm(out, { force: true })
      console.warn(`\x1b[33m⚠ images: ${src} emal olunmadı (${err.message}). Faylı yenidən .jpg kimi saxlayın.\x1b[0m`)
      break
    }
  }
}
// Paralel işləyir (nüvə sayı qədər): yüzlərlə şəkildə vaxt qazandırır
await Promise.all(Array.from({ length: Math.max(1, Math.min(4, cpus().length)) }, async () => {
  for (let job = jobs.shift(); job; job = jobs.shift()) await run(job)
}))

// Orijinalı silinmiş şəkillərin köhnə versiyaları təmizlənir
let removed = 0
for (const album of await list(OPT)) {
  if (!album.isDirectory()) continue
  for (const f of await list(join(OPT, album.name))) {
    const file = join(OPT, album.name, f.name)
    if (f.isFile() && !expected.has(file)) { await rm(file); removed++ }
  }
}
console.log(`images: ${made ? `${made} WebP yaradıldı` : 'hamısı hazırdır'}${removed ? `, ${removed} köhnə fayl silindi` : ''}${failed ? `, ${failed} xəta` : ''}`)
