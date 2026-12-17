// Next.js konfiqurasiyası
// output: 'export' — sayt build zamanı tam statik HTML-ə çevrilir (out/ qovluğu).
//   Server lazım deyil: Vercel, Netlify, GitHub Pages və ya istənilən hostinqdə işləyir, hücum səthi minimaldır.
//   Build only: in `next dev` an export config turns every unknown URL (including the one Chrome DevTools
//   requests on its own) into a 500 "missing param in generateStaticParams()" instead of a 404.
// trailingSlash — /ru/ və /elaqe/ kimi ünvanlar qovluq/index.html kimi yaranır (hər hostinqdə eyni işləyir).
// env.NEXT_PUBLIC_SITE_URL — saytın ünvanı. Əl ilə yazılmayıbsa, Vercel-in əsas domeni götürülür
//   (domen bağlanana qədər layihə.vercel.app, bağlanandan sonra sizin domen: kodu dəyişmək lazım deyil).
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js'
import { normalizeSite } from './src/lib/normalizeSite.mjs'

const SITE = normalizeSite(process.env.NEXT_PUBLIC_SITE_URL) || normalizeSite(process.env.VERCEL_PROJECT_PRODUCTION_URL)

/** @returns {import('next').NextConfig} */
const nextConfig = (phase) => ({
  env: { NEXT_PUBLIC_SITE_URL: SITE },
  ...(phase !== PHASE_DEVELOPMENT_SERVER && { output: 'export' }),
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true }, // statik export-da Next şəkil serveri yoxdur; şəkilləri scripts/images.mjs hazırlayır
})

export default nextConfig
