// Saytın tam ünvanı (məs. https://arzumakademiya.az): .env.production faylında NEXT_PUBLIC_SITE_URL.
// Boşdursa canonical, hreflang, sitemap və sosial önizləmə ünvanları yazılmır (səhv ünvan Google-a zərər verər).
export const SITE = (process.env.NEXT_PUBLIC_SITE_URL || '').trim().replace(/\/+$/, '')

// Dil → səhifə yolu
export const PATHS = { az: '/', ru: '/ru/' }
