'use client'
import { useEffect } from 'react'

const DURATION = 280
const EASE = 'cubic-bezier(.2, .7, .3, 1)'

// <details> özü açılıb-bağlanır, amma birdən (sıçrayaraq). Bu komponent heç nə çəkmir:
// yalnız [data-faq] içindəki sualların hündürlüyünü yumşaq animasiya edir.
// JS yüklənməyibsə və ya "azaldılmış hərəkət" seçilibsə, adi <details> kimi işləyir.
function animate(details, open) {
  const from = details.getBoundingClientRect().height // yarımçıq animasiya varsa, olduğu yerdən davam et
  details.getAnimations().forEach((a) => a.cancel())
  const summary = details.querySelector('summary')
  if (open) { details.open = true; delete details.dataset.closing } else details.dataset.closing = '1'
  const to = open ? details.scrollHeight : summary.offsetHeight
  details.style.overflow = 'clip'
  const anim = details.animate({ height: [`${from}px`, `${to}px`] }, { duration: DURATION, easing: EASE })
  anim.onfinish = anim.oncancel = () => {
    details.style.overflow = ''
    if (!open && anim.playState === 'finished') { details.open = false; delete details.dataset.closing }
  }
}

export default function FaqMotion() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onClick = (e) => {
      const summary = e.target.closest('[data-faq] summary')
      if (!summary || reduce.matches) return
      e.preventDefault()
      const details = summary.parentElement
      const opening = !details.open || details.dataset.closing === '1' // bağlanarkən klik → geri açılır
      if (opening) {
        // Eyni qrupda açıq olan digər sual da yumşaq bağlansın (brauzerin özü birdən bağlayardı)
        details.closest('[data-faq]').querySelectorAll('details[open]').forEach((d) => {
          if (d !== details && !d.dataset.closing) animate(d, false)
        })
      }
      animate(details, opening)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
  return null
}
