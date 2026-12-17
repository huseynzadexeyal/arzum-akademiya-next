import { useEffect } from 'react'

// Ekrandan çıxan elementlərə `data-off` qoyur; global.css bunlarda animasiyaları dayandırır.
// Beləcə telefon görünməyən bölmələr üçün boş yerə işləmir. Ehtiyat məsafə (rootMargin) yoxdur: əvvəl 150px idi,
// ona görə qonşu bölmənin animasiyaları da görünmədən işləyirdi.
export function usePauseOffscreen(selector = 'main > section') {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.toggleAttribute('data-off', !e.isIntersecting))
    }, { rootMargin: '0px' })
    document.querySelectorAll(selector).forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [selector])
}

// Scroll zamanı <main>-dəki bəzək animasiyaları bir anlıq dayanır (`data-scrolling`), dayanan kimi davam edir.
// Bu animasiyaların çoxu SVG daxilindədir və GPU-da yox, əsas thread-də hesablanır:
// zəif telefonda scroll kadrları onlarla yarışırdı (ölçmə: Teatrda ilişən kadrlar ~30% → ~10%).
export function usePauseWhileScrolling(selector = 'main', idleMs = 150) {
  useEffect(() => {
    const el = document.querySelector(selector)
    if (!el) return undefined
    let timer = 0
    const onScroll = () => {
      if (!timer) el.setAttribute('data-scrolling', '')
      clearTimeout(timer)
      timer = setTimeout(() => { el.removeAttribute('data-scrolling'); timer = 0 }, idleMs)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); clearTimeout(timer); el.removeAttribute('data-scrolling') }
  }, [selector, idleMs])
}
