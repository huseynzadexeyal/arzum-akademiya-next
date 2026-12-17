// Saytın tam ünvanı (məs. https://arzumakademiya.az).
// Haradan gəlir: NEXT_PUBLIC_SITE_URL, o yoxdursa Vercel-in əsas domeni (seçim next.config.mjs-dədir).
// Boşdursa canonical, hreflang, sitemap və sosial önizləmə ünvanları yazılmır (səhv ünvan Google-a zərər verər).
import { normalizeSite } from './normalizeSite.mjs'

export const SITE = normalizeSite(process.env.NEXT_PUBLIC_SITE_URL)

// Dil → səhifə yolu
export const PATHS = { az: '/', ru: '/ru/' }
