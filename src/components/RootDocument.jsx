// Hər iki dilin <html> qabığı (yalnız lang fərqlidir). Server komponentidir: brauzerə JS göndərmir.
import '@/styles/fonts.css'
import '@/styles/global.css'

// İlk ekranda görünən şriftlər əvvəlcədən yüklənir: başlıq gec gəlib mətni sıçratmasın (CLS)
const PRELOAD = {
  az: ['unbounded-latin-700', 'unbounded-latin-ext-700', 'onest-latin-400', 'onest-latin-ext-400'],
  ru: ['unbounded-cyrillic-700', 'onest-cyrillic-400', 'onest-latin-400'],
}

const OTHER = { az: 'ru', ru: 'az' }
const PAGE = { az: '/', ru: '/ru/' }

export default function RootDocument({ lang, children }) {
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        {PRELOAD[lang].map((f) => (
          <link key={f} rel="preload" href={`/fonts/${f}.woff2`} as="font" type="font/woff2" crossOrigin="" />
        ))}
        {/* Digər dilin səhifəsi və şriftləri boş vaxtda öncədən yüklənir: dil dəyişmək ani olsun */}
        <link rel="prefetch" href={PAGE[OTHER[lang]]} />
        {PRELOAD[OTHER[lang]].filter((f) => !PRELOAD[lang].includes(f)).map((f) => (
          <link key={f} rel="prefetch" href={`/fonts/${f}.woff2`} as="font" type="font/woff2" crossOrigin="" />
        ))}
        {/* Tema səhifə görünməzdən əvvəl qoyulmalıdır, ona görə adi (sinxron) skriptdir — 2 KB */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/theme-init.js" />
      </head>
      <body>
        {/* Loading ekranı: yalnız yükləmə 0.4 san-dən uzun çəkəndə görünür (sürətli internetdə heç görünmür).
            Gizlətməni public/theme-init.js edir; JS işləməsə belə CSS 6 san sonra özü gizlədir. */}
        <div id="splash" className="splash" aria-hidden="true" suppressHydrationWarning>
          <div className="splash-ring">
            <img src="/logo-128.webp" alt="" width="112" height="112" decoding="async" />
          </div>
        </div>
        {children}
      </body>
    </html>
  )
}
