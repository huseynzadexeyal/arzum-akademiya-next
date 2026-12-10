// `npm run build` sonrası: hər HTML səhifəyə sərt Content-Security-Policy (CSP) yazır.
//
// Niyə lazımdır: Next.js səhifəyə öz kiçik daxili skriptlərini yazır. Sərt CSP ("yalnız öz faylımız")
// onları bloklayar, "hər daxili skriptə icazə" ('unsafe-inline') isə qorumanı zəiflədər.
// Həll: build-dən sonra hər səhifədəki daxili skriptlərin SHA-256 "barmaq izi" hesablanır və yalnız
// onlara icazə verilir. Kimsə səhifəyə başqa skript yeritsə, brauzer onu işlətməyəcək.
// (Server başlığındakı CSP — vercel.json — qalan qaydaları verir; ikisi birlikdə tətbiq olunur.)
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { addCsp } from './csp-core.mjs'

const OUT = 'out'
let pages = 0
for (const f of readdirSync(OUT, { recursive: true }).filter((f) => f.endsWith('.html'))) {
  const file = join(OUT, f)
  const html = readFileSync(file, 'utf8')
  const next = addCsp(html)
  if (next !== html) { writeFileSync(file, next); pages++ }
}
console.log(`csp: ${pages} səhifəyə skript barmaq izləri yazıldı`)
