// Hər dil səhifəsi üçün meta məlumat (title, description, hreflang, sosial önizləmə) və JSON-LD.
import { getDictionary } from '@/i18n/getDictionary'
import { contact } from '@/data/contact'
import { SITE, PATHS } from '@/lib/site'

const OG_LOCALE = { az: 'az_AZ', ru: 'ru_RU' }

export function pageMetadata(lang) {
  const t = getDictionary(lang)
  const meta = {
    title: t.title,
    description: t.desc,
    robots: { index: true, follow: true, 'max-image-preview': 'large' },
    icons: { icon: '/favicon.png', apple: '/apple-touch-icon.png' },
    other: { 'geo.region': 'AZ-BA', 'geo.placename': 'Binəqədi, Bakı' },
    openGraph: {
      type: 'website',
      siteName: 'Arzum Akademiya',
      locale: OG_LOCALE[lang],
      alternateLocale: Object.values(OG_LOCALE).filter((l) => l !== OG_LOCALE[lang]),
      title: t.title,
      description: t.desc,
    },
    twitter: { card: 'summary_large_image', title: t.title, description: t.desc },
    // Google Search Console təsdiqi: kodu buraya yazın
    // verification: { google: 'KODUNUZ' },
  }
  if (SITE) {
    meta.metadataBase = new URL(SITE)
    meta.alternates = {
      canonical: PATHS[lang],
      languages: { az: PATHS.az, ru: PATHS.ru, 'x-default': PATHS.az },
    }
    meta.openGraph.url = PATHS[lang]
    meta.openGraph.images = [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Arzum Akademiyası, Şəhid Vüsal Məmmədov adına bağça, Binəqədi' }]
  }
  return meta
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#07131d' },
  ],
}

// Google üçün təşkilat məlumatı (axtarışda zəngin nəticə, xəritə)
export function jsonLd(lang) {
  const t = getDictionary(lang)
  const data = {
    '@context': 'https://schema.org',
    '@type': ['Preschool', 'ChildCare'],
    name: 'Arzum Akademiya',
    alternateName: ['Arzum Akademiyası', 'Şəhid Vüsal Məmmədov adına bağça', 'Şəhid Vüsal Məmmədov adına Uşaq İnkişaf Akademiyası', 'Binəqədi bağça'],
    description: t.desc,
    inLanguage: lang,
    telephone: `+${contact.wa}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'G. Ramazanov küçəsi',
      addressLocality: 'Binəqədi',
      addressRegion: 'Bakı',
      addressCountry: 'AZ',
    },
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Binəqədi rayonu' },
      { '@type': 'City', name: 'Bakı' },
    ],
    knowsAbout: ['Şəhid Vüsal Məmmədov adına bağça', 'məktəbə hazırlıq', 'uşaq rəsm dərnəyi', 'uşaq rəqs dərnəyi', 'kukla teatrı', 'uşaq inkişaf mərkəzi'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Fəaliyyətlər',
      itemListElement: ['Məktəbə hazırlıq', 'Rəsm və yaradıcılıq', 'Rəqs və səhnə', 'Kiçik aşpazlar', 'Kukla teatrı']
        .map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
    },
    sameAs: [contact.instagram],
  }
  if (SITE) Object.assign(data, { url: `${SITE}${PATHS[lang]}`, logo: `${SITE}/logo.png`, image: `${SITE}/og-image.png` })
  // "<" simvolu qaçırılır: JSON içində </script> ola bilməsin
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
