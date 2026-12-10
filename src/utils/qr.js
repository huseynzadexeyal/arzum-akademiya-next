// QR kodu SVG mətni kimi qurur (şəkil faylı lazım deyil, istənilən ölçüdə kəskin görünür).
// level 'H' — kodun ~30%-i örtülsə də oxunur: ortaya loqo qoymaq olur.
import qrcode from 'qrcode-generator'
import { SITE } from '@/lib/site'

export function qrSvg(text, { color = '#0a2540', bg = '#ffffff', margin = 2, level = 'H' } = {}) {
  const qr = qrcode(0, level)
  qr.addData(text, 'Byte')
  qr.make()
  const n = qr.getModuleCount()
  const size = n + margin * 2
  let d = ''
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (qr.isDark(r, c)) d += `M${c + margin} ${r + margin}h1v1h-1z`
    }
  }
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges">` +
    `<rect width="${size}" height="${size}" fill="${bg}"/><path d="${d}" fill="${color}"/></svg>`
  )
}

// Saytın ünvanı: NEXT_PUBLIC_SITE_URL, yoxdursa (yalnız brauzerdə) açıq olan səhifənin ünvanı
export const siteUrl = () => SITE || (typeof window !== 'undefined' ? window.location.origin : '')
