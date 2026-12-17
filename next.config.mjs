// Next.js konfiqurasiyası
// output: 'export' — sayt build zamanı tam statik HTML-ə çevrilir (out/ qovluğu).
//   Server lazım deyil: Vercel, Netlify, GitHub Pages və ya istənilən hostinqdə işləyir, hücum səthi minimaldır.
// trailingSlash — /ru/ və /elaqe/ kimi ünvanlar qovluq/index.html kimi yaranır (hər hostinqdə eyni işləyir).
// env.NEXT_PUBLIC_SITE_URL — saytın ünvanı. Əl ilə yazılmayıbsa, Vercel-in əsas domeni götürülür
//   (domen bağlanana qədər layihə.vercel.app, bağlanandan sonra sizin domen: kodu dəyişmək lazım deyil).
import { normalizeSite } from './src/lib/normalizeSite.mjs'

const SITE = normalizeSite(process.env.NEXT_PUBLIC_SITE_URL) || normalizeSite(process.env.VERCEL_PROJECT_PRODUCTION_URL)

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: { NEXT_PUBLIC_SITE_URL: SITE },
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true }, // statik export-da Next şəkil serveri yoxdur; şəkilləri scripts/images.mjs hazırlayır
}

export default nextConfig
