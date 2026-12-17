// Köhnə faylları silir. 1) Köhnə marşrut qovluqları: src/app/(az) və src/app/(ru).
// Onların işini src/app/[[...locale]] görür; ikisi birlikdə qalsa, Next.js build-i dayandırır
// ("You cannot define a route with the same specificity as an optional catch-all route").
// `npm run dev` və `npm run build` əvvəli işləyir. Qovluqlar git-dən də silinəndən sonra bu faylı
// və package.json-dakı çağırışını çıxarmaq olar.
import { closeSync, existsSync, openSync, readSync, readdirSync, rmSync, statSync } from 'node:fs'

const LEGACY = [
  'src/app/(az)', 'src/app/(ru)',
  // Videosuz (çəkilmiş) kukla səhnələri çıxarıldı
  'src/components/sections/Theatre/Puppets.jsx', 'src/components/sections/Theatre/PuppetsLazy.jsx', 'src/components/sections/Theatre/Puppets.module.css',
  // Səssiz və keyfiyyətsiz video
  ...['.mp4', '.jpg', '-32.webp', '-400.webp'].map((x) => `public/videos/cirtdan-kukla-teatri${x}`),
]

// Əvəzedici marşrut yerindədirsə silirik: yoxsa sayt səhifəsiz qalardı
if (existsSync('src/app/[[...locale]]/page.jsx')) {
  for (const dir of LEGACY) {
    if (!existsSync(dir)) continue
    rmSync(dir, { recursive: true, force: true })
    console.log(`clean: köhnə ${dir} silindi`)
  }
}

// 2) Yeri dəyişdirilmiş videoların köhnə nüsxələri (kukla → səhnə, qurban → ramazan, bağça → oyunlar və dərslər).
// Yalnız yeni yerdəki faylın eynisidirsə silinir: sonradan həmin ada qoyulan başqa videoya toxunulmur.
const MOVED = [
  ['public/gallery/kukla/1', 'public/videos/mavi-qus.mp4'],
  ['public/gallery/kukla/2', 'public/videos/kukla-xanim.mp4'],
  ['public/gallery/kukla/3', 'public/videos/kuklalarla-gorus.mp4'],
  ['public/gallery/qurban/1', 'public/gallery/ramazan/1.mp4'],
  ['public/gallery/bagca/5', 'public/gallery/oyunlar/14.mp4'],
  ['public/gallery/bagca/6', 'public/gallery/dersler/13.mp4'],
]
const TAIL = 1048576 // son 1 MB (faylın başlığında hər nüsxə üçün fərqli texniki nömrə ola bilər)

function tail(file) {
  const { size } = statSync(file)
  const buf = Buffer.alloc(Math.min(TAIL, size))
  const fd = openSync(file, 'r')
  try { readSync(fd, buf, 0, buf.length, size - buf.length) } finally { closeSync(fd) }
  return buf
}
const same = (a, b) => statSync(a).size === statSync(b).size && tail(a).equals(tail(b))

for (const [old, moved] of MOVED) {
  const video = `${old}.mp4`
  if (!existsSync(video) || !existsSync(moved) || !same(video, moved)) continue
  rmSync(video)
  rmSync(`${old}.poster.jpg`, { force: true })
  console.log(`clean: ${video} silindi (yeni yeri: ${moved})`)
}
// 3) Başqa alboma birləşdirilmiş albomlar (açıq hava → 1 iyun, nağıl qonaqları → ad günləri).
// Fayl yalnız yeni albomda tam eyni nüsxəsi varsa silinir; nüsxəsi olmayan fayla toxunulmur.
const GALLERY = 'public/gallery'
const MERGED = [['aciq-hava', 'iyun-1'], ['qonaqlar', 'ad-gunleri']]
for (const [from, to] of MERGED) {
  const [src, dst] = [`${GALLERY}/${from}`, `${GALLERY}/${to}`]
  if (!existsSync(src) || !existsSync(dst)) continue
  const copies = readdirSync(dst).map((f) => `${dst}/${f}`).filter((f) => statSync(f).isFile())
  for (const f of readdirSync(src)) {
    const old = `${src}/${f}`
    if (f === '.gitkeep' || !statSync(old).isFile()) continue
    if (copies.some((c) => same(old, c))) rmSync(old)
    else console.warn(`clean: ${old} saxlanıldı (${to} albomunda nüsxəsi yoxdur)`)
  }
}

// 4) Photos of the removed "bagca" album, deleted at the owner's request. The byte size is checked so that
// a different photo saved later under the same name is never deleted.
const REMOVED_PHOTOS = { '1.jpg': 104891, '2.jpg': 452735, '3.jpg': 345562, '4.jpg': 132123 }
for (const [name, size] of Object.entries(REMOVED_PHOTOS)) {
  const photo = `${GALLERY}/bagca/${name}`
  if (!existsSync(photo) || statSync(photo).size !== size) continue
  rmSync(photo)
  console.log(`clean: ${photo} silindi`)
}

// Saytdan çıxarılmış albomların boş qovluqları (içində başqa fayl varsa, toxunulmur)
for (const album of ['qurban', 'kukla', 'bagca', ...MERGED.map(([from]) => from)]) {
  const dir = `${GALLERY}/${album}`
  if (existsSync(dir) && readdirSync(dir).every((f) => f === '.gitkeep')) rmSync(dir, { recursive: true })
  // Avtomatik yaranmış WebP-lər: orijinal qovluq artıq yoxdursa, onlar da lazım deyil
  if (!existsSync(dir)) rmSync(`${GALLERY}/_opt/${album}`, { recursive: true, force: true })
}
