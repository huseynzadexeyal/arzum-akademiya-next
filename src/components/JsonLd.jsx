import { jsonLd } from '@/lib/seo'

// Google üçün strukturlaşdırılmış məlumat. type="application/ld+json" icra olunmur (CSP-yə aid deyil).
export default function JsonLd({ lang }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(lang) }} />
}
