'use client'
import { useEffect, useRef, useState } from 'react'
import styles from './Confetti.module.css'

const COLORS = ['#00B5E2', '#EF3340', '#509E2F', '#FFC83D']

// Konfeti öz komponentində: kliklər bütün səhifəni yenidən render etmir.
let emit = () => {}
let seq = 0 // benzərsiz açarlar üçün sayğac (təsadüfi ədədlər toqquşa bilər)

// Client komponentlərində: onClick={fireConfetti}.
// Server komponentlərində JS lazım deyil: elementə data-confetti atributu qoymaq kifayətdir.
export const fireConfetti = (e) => {
  const r = e.currentTarget.getBoundingClientRect()
  emit(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2)
}

export default function Confetti() {
  const [bits, setBits] = useState([])
  const timers = useRef(new Set())

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pending = timers.current
    emit = (x, y) => {
      if (reduce.matches) return // hərəkətdən narahat olanlara konfeti göstərilmir
      const n = window.innerWidth < 800 ? 9 : 14
      const add = Array.from({ length: n }, (_, i) => ({
        id: ++seq, x, y,
        dx: (Math.random() - 0.5) * 320,
        dy: -60 - Math.random() * 180,
        c: COLORS[i % COLORS.length],
        r: Math.random() * 540,
      }))
      setBits((b) => [...b, ...add])
      const id = setTimeout(() => {
        pending.delete(id)
        setBits((b) => b.filter((k) => !add.includes(k)))
      }, 1000)
      pending.add(id)
    }
    // data-confetti olan istənilən elementə klik (server komponentləri üçün): bir dinləyici bütün səhifəyə bəs edir
    const onDocClick = (e) => {
      const el = e.target.closest?.('[data-confetti]')
      if (el) fireConfetti({ currentTarget: el, clientX: e.clientX, clientY: e.clientY })
    }
    document.addEventListener('click', onDocClick)
    return () => { emit = () => {}; document.removeEventListener('click', onDocClick); pending.forEach(clearTimeout); pending.clear() }
  }, [])

  return (
    <div className={styles.bits} aria-hidden="true">
      {bits.map((b) => (
        <i
          key={b.id}
          className={styles.bit}
          style={{ left: b.x, top: b.y, background: b.c, '--dx': `${b.dx}px`, '--dy': `${b.dy + 260}px`, '--r': `${b.r}deg` }}
        />
      ))}
    </div>
  )
}
