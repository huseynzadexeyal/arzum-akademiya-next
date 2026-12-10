'use client'
import { useEffect, useRef } from 'react'
import styles from './Trail.module.css'

// Yalnız desktop-da: scroll irəlilədikcə uşaq yolla aşağı gedir.
// Hər kadrda bir dəfə --p (0..1) dəyişəni yenilənir; React yenidən render olunmur.
export default function Trail() {
  const ref = useRef(null)
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      ref.current?.style.setProperty('--p', max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : '0')
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }
  }, [])
  return (
    <div ref={ref} className={styles.trail} aria-hidden="true">
      <i className={styles.fill} />
      <span className={styles.kid}>🧒</span>
    </div>
  )
}
