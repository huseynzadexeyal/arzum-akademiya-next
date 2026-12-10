'use client'
import { useEffect, useRef, useState } from 'react'
import { useApp } from '@/context/AppContext'
import { contact, telHref } from '@/data/contact'
import { NAV_LINKS, LANGS, SECTION, SPY_ALIAS } from '@/data/nav'
import { PATHS } from '@/lib/site'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import Button from '@/components/ui/Button'
import Logo from '@/components/ui/Logo'
import styles from './Nav.module.css'

// Düymə rejimləri dövrə vurur: avtomatik → işıqlı → qaranlıq
const NEXT_MODE = { auto: 'light', light: 'dark', dark: 'auto' }
const MODE_ICON = { auto: '🌗', light: '☀', dark: '☾' }

// Ekranın yuxarısındakı bölməni və ona nisbətən mövqeyi yadda saxlayır (dil dəyişmədən əvvəl)
function saveSpot() {
  try {
    const sections = document.querySelectorAll('main section[id]')
    let pick = null
    for (const s of sections) { if (s.getBoundingClientRect().top <= 1) pick = s; else break }
    if (!pick) return // səhifənin ən yuxarısındayıq — bərpaya ehtiyac yoxdur
    sessionStorage.setItem('arzumSpot', JSON.stringify({ id: pick.id, top: pick.getBoundingClientRect().top, t: Date.now() }))
  } catch { /* sessionStorage bağlıdırsa adi keçid */ }
}

export default function Nav() {
  const { t, lang, mode, setMode } = useApp()
  const spied = useScrollSpy([...NAV_LINKS.map(([id]) => id), ...Object.keys(SPY_ALIAS)])
  const active = SPY_ALIAS[spied] || spied
  const linksRef = useRef(null)
  const [hidden, setHidden] = useState(false)

  // Telefonda: aşağı sürüşəndə başlıq gizlənir (ekranda daha çox yer), yuxarı sürüşəndə qayıdır
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 800px)')
    let last = window.scrollY
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const y = window.scrollY
        const d = y - last
        if (Math.abs(d) < 10) return // kiçik titrəmələrə reaksiya vermə
        setHidden(mq.matches && d > 0 && y > 200)
        last = y
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  // Telefonda aktiv düyməni sürüşən sətrin ortasına gətirir
  useEffect(() => {
    const box = linksRef.current
    const el = box && box.querySelector('[aria-current="true"]')
    if (!el || box.scrollWidth <= box.clientWidth) return
    box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' })
  }, [active])

  return (
    <header className={`${styles.nav} ${hidden ? styles.hidden : ''}`}>
      <a href={`#${SECTION.top}`} className={styles.brand}><Logo className={styles.logo} />Arzum Akademiya</a>

      <nav className={styles.links} aria-label={t.menu} ref={linksRef}>
        {NAV_LINKS.map(([id, k]) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{t.nav[k]}</a>
        ))}
      </nav>

      <div className={styles.tools}>
        <div className={styles.langs} role="group" aria-label={t.langLabel}>
          {/* Hər dil ayrıca səhifədir (/ və /ru/). Keçəndə olduğun yer yadda saxlanılır (public/theme-init.js bərpa edir) */}
          {LANGS.map((l) => (
            <a
              key={l} className={styles.chip} href={PATHS[l]} hrefLang={l} lang={l}
              aria-current={lang === l ? 'page' : undefined}
              onClick={() => { if (lang !== l) saveSpot() }}
            >
              {l.toUpperCase()}
            </a>
          ))}
        </div>
        <button className={styles.chip} aria-label={`${t.theme}: ${t.modes[mode]}`} title={t.modes[mode]} onClick={() => setMode(NEXT_MODE[mode])}>
          {MODE_ICON[mode]}
        </button>
        <span className={styles.call}>
          <Button size="sm" href={telHref} aria-label={contact.phone}>{contact.phone}</Button>
        </span>
      </div>
    </header>
  )
}
