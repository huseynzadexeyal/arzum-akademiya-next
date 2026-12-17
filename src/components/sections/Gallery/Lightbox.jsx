import { useEffect, useRef } from 'react'
import styles from './Lightbox.module.css'

const SWIPE = 50 // px: bundan qısa hərəkət toxunuş sayılır

// Albom görüntüləyicisi: şəkil və video, ← → və ya barmaqla sürüşdürmə ilə keçid, Esc ilə bağlanır, altda kiçik şəkillər.
// items: { type, src, thumb?, poster? } (src/lib/gallery.js)
export default function Lightbox({ items, index, title, emoji, empty, labels, onChange }) {
  const len = items.length
  const dialog = useRef(null)
  const touch = useRef(null) // barmaqla sürüşdürmənin başlanğıc nöqtəsi
  const open = index !== null

  // Açılanda fokus bağla düyməsinə keçir, bağlananda əvvəlki elementə qayıdır
  useEffect(() => {
    if (!open) return undefined
    const opener = document.activeElement
    dialog.current?.querySelector('button')?.focus()
    return () => { if (opener instanceof HTMLElement) opener.focus() }
  }, [open])

  useEffect(() => {
    if (index === null) return
    const onKey = (e) => {
      if (e.key === 'Tab' && dialog.current) { // fokus pəncərədən çıxmasın
        const f = [...dialog.current.querySelectorAll('button')]
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
      if (e.key === 'Escape') onChange(null)
      if (!len) return
      if (e.key === 'ArrowRight') onChange((index + 1) % len)
      if (e.key === 'ArrowLeft') onChange((index + len - 1) % len)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [index, len, onChange])

  // Qonşu şəkillər əvvəlcədən yüklənir: keçid dərhal olur (videolar yüklənmir, trafik getməsin)
  useEffect(() => {
    if (index === null || len < 2) return
    for (const d of [1, -1]) {
      const it = items[(index + d + len) % len]
      if (it.type === 'photo') new Image().src = it.src
    }
  }, [index, len, items])

  // Çox şəkilli albomda seçilmiş kiçik şəkil zolaqdan kənarda qalmasın
  useEffect(() => {
    if (index === null) return
    dialog.current?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [index])

  if (index === null) return null

  const cur = items[index]
  const stop = (e) => e.stopPropagation()
  const onTouchStart = (e) => {
    // Bir barmaq: sürüşdürmə. İki barmaq (böyütmə) və video (öz idarəetməsi var) sayılmır.
    touch.current = e.touches.length === 1 && cur?.type !== 'video' ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null
  }
  const onTouchEnd = (e) => {
    const from = touch.current
    touch.current = null
    if (!from || len < 2 || (window.visualViewport?.scale ?? 1) > 1.05) return // böyüdülmüş şəkildə keçid olmasın
    const dx = e.changedTouches[0].clientX - from.x
    const dy = e.changedTouches[0].clientY - from.y
    if (Math.abs(dx) < SWIPE || Math.abs(dx) < Math.abs(dy) * 1.5) return
    onChange((index + (dx < 0 ? 1 : -1) + len) % len)
  }
  const step = (d) => (e) => { e.stopPropagation(); onChange((index + d + len) % len) }

  return (
    // Fon klik-i yalnız siçan üçündür: klaviaturada Esc və "bağla" düyməsi var
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <div ref={dialog} className={styles.lb} role="dialog" aria-modal="true" aria-label={title} onClick={() => onChange(null)}>
      <button className={styles.close} aria-label={labels.close} onClick={() => onChange(null)}>✕</button>

      {len > 0 ? (
        <>
          {len > 1 && <button className={`${styles.nav} ${styles.prev}`} aria-label={labels.prev} onClick={step(-1)}>‹</button>}
          {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */}
          <figure onClick={stop}>
            <div className={styles.media} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} onTouchCancel={() => { touch.current = null }}>
              {cur.type === 'video' ? (
                // eslint-disable-next-line jsx-a11y/media-has-caption -- kukla tamaşası videoları, altyazı mətni yoxdur
                <video key={cur.src} src={cur.src} poster={cur.poster} controls autoPlay playsInline preload="metadata" />
              ) : (
                <img key={cur.src} src={cur.src} alt={title} decoding="async" />
              )}
            </div>
            <figcaption><span>{title}</span><b>{index + 1} / {len}</b></figcaption>
            {len > 1 && (
              <div className={styles.thumbs}>
                {items.map((it, k) => (
                  <button key={it.src} aria-label={`${k + 1}`} aria-current={k === index ? 'true' : undefined} onClick={() => onChange(k)}>
                    {(it.thumb || it.type === 'photo') && <img src={it.thumb || it.src} alt="" width="58" height="58" loading="lazy" decoding="async" />}
                    {it.type === 'video' && <span>▶</span>}
                  </button>
                ))}
              </div>
            )}
          </figure>
          {len > 1 && <button className={`${styles.nav} ${styles.next}`} aria-label={labels.next} onClick={step(1)}>›</button>}
        </>
      ) : (
        // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
        <figure className={styles.none} onClick={stop}>
          <div className={styles.noneEmoji} aria-hidden="true">{emoji}</div>
          <figcaption><span>{title}</span></figcaption>
          <p>{empty}</p>
        </figure>
      )}
    </div>
  )
}
