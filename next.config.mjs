// Next.js konfiqurasiyası
// output: 'export' — sayt build zamanı tam statik HTML-ə çevrilir (out/ qovluğu).
//   Server lazım deyil: Vercel, Netlify, GitHub Pages və ya istənilən hostinqdə işləyir, hücum səthi minimaldır.
// trailingSlash — /ru/ və /elaqe/ kimi ünvanlar qovluq/index.html kimi yaranır (hər hostinqdə eyni işləyir).
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true }, // statik export-da Next şəkil serveri yoxdur; şəkilləri scripts/images.mjs hazırlayır
}

export default nextConfig
