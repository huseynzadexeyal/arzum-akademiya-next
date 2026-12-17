// `npm run build` sonrası: WebP versiyası olan ORİJİNAL qalereya şəkillərini out/ qovluğundan çıxarır.
// 1) Orijinallarda çəkiliş yerinin GPS-i ola bilər: uşaq şəkillərində bu açıq internetə çıxmamalıdır.
// 2) Sayt yüngülləşir (5-8 MB-lıq fayllar yerləşdirilmir). public/ qovluğundakı orijinallara toxunulmur.
import { existsSync, readdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { LARGE, OPTIMIZABLE, OPT_DIR, PHOTO, VIDEO, optPath } from './media.mjs'

const ROOT = 'out/gallery'
let n = 0
if (existsSync(ROOT)) {
  rmSync(join(ROOT, 'README.txt'), { force: true })
  for (const album of readdirSync(ROOT, { withFileTypes: true })) {
    if (!album.isDirectory() || album.name === OPT_DIR) continue
    for (const f of readdirSync(join(ROOT, album.name))) {
      const optimized = OPTIMIZABLE.test(f) && existsSync(join(ROOT, OPT_DIR, optPath(album.name, f, LARGE)))
      const unusable = !PHOTO.test(f) && !VIDEO.test(f) // .heic və s.: saytda onsuz da görünmür
      if (!optimized && !unusable) continue
      rmSync(join(ROOT, album.name, f))
      n++
    }
  }
}
console.log(`prune: ${n} orijinal fayl sayta çıxarılmadı`)
