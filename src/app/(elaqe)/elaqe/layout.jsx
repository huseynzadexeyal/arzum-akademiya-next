import '@/styles/elaqe-base.css'

// /elaqe/ ayrıca kök layout-dur: saytın şriftləri, teması və skriptləri lazım deyil (tez açılsın).
export const metadata = {
  title: 'Əlaqə — Arzum Akademiya',
  description: 'Şəhid Vüsal Məmmədov adına Uşaq İnkişaf Akademiyası: Instagram, WhatsApp və telefon.',
  icons: { icon: '/favicon.png', apple: '/apple-touch-icon.png' },
  robots: { index: false, follow: true }, // QR üçün xidməti səhifə: axtarışda əsas səhifə ilə rəqabət etməsin
}
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#55c2ec' }

export default function Layout({ children }) {
  return (
    <html lang="az">
      <body>{children}</body>
    </html>
  )
}
