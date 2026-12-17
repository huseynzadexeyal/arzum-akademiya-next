// Hər dil səhifəsi üçün meta məlumat (title, description, hreflang, sosial önizləmə) və JSON-LD.
import { getDictionary } from '@/i18n/getDictionary'
import { contact, place } from '@/data/contact'
import { SITE, PATHS } from '@/lib/site'

const OG_LOCALE = { az: 'az_AZ', ru: 'ru_RU' }

export function pageMetadata(lang) {
  const t = getDictionary(lang)
  const meta = {
    title: t.title,
    description: t.desc,
    robots: { index: true, follow: true, 'max-image-preview': 'large' },
    icons: { icon: '/favicon.png', apple: '/apple-touch-icon.png' },
    other: {
      'geo.region': 'AZ-BA',
      'geo.placename': 'Binəqədi, Bakı',
      // Bing Webmaster Tools ownership code (Bing also feeds Copilot)
      ...(process.env.BING_SITE_VERIFICATION && { 'msvalidate.01': process.env.BING_SITE_VERIFICATION.trim() }),
    },
    openGraph: {
      type: 'website',
      siteName: 'Arzum Akademiya',
      locale: OG_LOCALE[lang],
      alternateLocale: Object.values(OG_LOCALE).filter((l) => l !== OG_LOCALE[lang]),
      title: t.title,
      description: t.desc,
    },
    twitter: { card: 'summary_large_image', title: t.title, description: t.desc },
    // Google Search Console təsdiqi: kodu .env.production-a və ya Vercel → Environment Variables-a yazın
    ...(process.env.GOOGLE_SITE_VERIFICATION && { verification: { google: process.env.GOOGLE_SITE_VERIFICATION.trim() } }),
  }
  if (SITE) {
    meta.metadataBase = new URL(SITE)
    meta.alternates = {
      canonical: PATHS[lang],
      languages: { az: PATHS.az, ru: PATHS.ru, 'x-default': PATHS.az },
    }
    meta.openGraph.url = PATHS[lang]
    meta.openGraph.images = [{ url: '/og-image.png', width: 1200, height: 630, alt: t.title }]
    meta.twitter.images = ['/og-image.png']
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

// FAQ cavabındakı {tel} yeri telefon nömrəsi ilə doldurulur (səhifədə görünən mətnlə eyni olmalıdır)
const plain = (text) => text.replaceAll('{tel}', contact.phone)

// Google üçün strukturlaşdırılmış məlumat: bağça, sayt, səhifə və suallar bir-birinə @id ilə bağlanır.
// Qayda: yalnız səhifədə görünən, real məlumat yazılır (uydurma reytinq, qiymət və ya saat Google cəzasına səbəb olur).
export function jsonLd(lang) {
  const t = getDictionary(lang)
  const home = `${SITE}${PATHS.az}`
  const page = `${SITE}${PATHS[lang]}`
  const id = (base, name) => (SITE ? `${base}#${name}` : `#${name}`)

  const [lat, lng] = contact.coords.split(',').map(Number)

  const school = {
    '@type': ['Preschool', 'ChildCare'],
    '@id': id(home, 'akademiya'),
    name: 'Arzum Akademiya',
    alternateName: ['Arzum Akademiyası', 'Şəhid Vüsal Məmmədov adına bağça', 'Şəhid Vüsal Məmmədov adına Uşaq İnkişaf Akademiyası'],
    description: t.desc,
    telephone: `+${contact.wa}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'G. Ramazanov küçəsi',
      addressLocality: 'Binəqədi',
      addressRegion: 'Bakı',
      addressCountry: 'AZ',
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${place}`,
    ...(contact.coords && { geo: { '@type': 'GeoCoordinates', latitude: lat, longitude: lng } }),
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Binəqədi rayonu' },
      { '@type': 'City', name: 'Bakı' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t.nav.act,
      itemListElement: [...t.acts, [t.thH, t.thLead]]
        .map(([name, description]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, description } })),
    },
    sameAs: [contact.instagram],
    ...(SITE && { url: home, logo: `${SITE}/logo.png`, image: `${SITE}/og-image.png` }),
  }
  const website = {
    '@type': 'WebSite',
    '@id': id(home, 'sayt'),
    name: 'Arzum Akademiya', // axtarış nəticəsində saytın adı kimi görünür
    alternateName: 'Arzum Akademiyası',
    inLanguage: Object.keys(PATHS),
    publisher: { '@id': school['@id'] },
    ...(SITE && { url: home }),
  }
  const faq = {
    '@type': ['WebPage', 'FAQPage'],
    '@id': id(page, 'sehife'),
    name: t.title,
    description: t.desc,
    inLanguage: lang,
    isPartOf: { '@id': website['@id'] },
    about: { '@id': school['@id'] },
    mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plain(a) } })),
    ...(SITE && { url: page }),
  }
  // "<" simvolu qaçırılır: JSON içində </script> ola bilməsin
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [school, website, faq] }).replace(/</g, '\\u003c')
}
