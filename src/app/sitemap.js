import { SITE, PATHS } from '@/lib/site'

export const dynamic = 'force-static'

// sitemap.xml: Google-a hər iki dil səhifəsini və onların əlaqəsini (hreflang) bildirir
export default function sitemap() {
  if (!SITE) return []
  const languages = { az: `${SITE}${PATHS.az}`, ru: `${SITE}${PATHS.ru}` }
  return Object.values(PATHS).map((p) => ({
    url: `${SITE}${p}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: p === '/' ? 1 : 0.8,
    alternates: { languages },
  }))
}
