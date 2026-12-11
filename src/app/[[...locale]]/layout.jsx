import RootDocument from '@/components/RootDocument'
import { pageMetadata, viewport as vp } from '@/lib/seo'

// Hər iki dil BİR root layout-dadır: / (az) və /ru/ (ru).
// Ayrı root layout olanda Next dil keçidini tam səhifə yüklənməsi ilə edirdi (gecikmə hiss olunurdu);
// indi keçid client-side gedir — səhifə yenidən yüklənmir, scroll yerində qalır.
export const dynamicParams = false // yalnız bu iki ünvan var, qalanı 404
export const generateStaticParams = () => [{ locale: [] }, { locale: ['ru'] }]
export const viewport = vp

export const langOf = async (params) => ((await params).locale?.[0] === 'ru' ? 'ru' : 'az')

export async function generateMetadata({ params }) {
  return pageMetadata(await langOf(params))
}

export default async function Layout({ children, params }) {
  return <RootDocument lang={await langOf(params)}>{children}</RootDocument>
}
