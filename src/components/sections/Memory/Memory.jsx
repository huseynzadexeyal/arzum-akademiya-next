'use client'
import { useState } from 'react'
import { useApp } from '@/context/AppContext'
import Button from '@/components/ui/Button'
import Carnation from './Carnation'
import styles from './Memory.module.css'
import { SECTION } from '@/data/nav'

const MAX_FLOWERS = 40

export default function Memory() {
  const { t } = useApp()
  const [count, setCount] = useState(0)
  return (
    <section id={SECTION.memory} className={styles.mem}>
      <h2 className={styles.title}>{t.memH}</h2>
      <p className={styles.lead}>{t.memLead}</p>

      <div className={styles.days}>
        {t.mdays.map(([date, title, text]) => (
          <article key={date}>
            <b>{date}</b>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>

      <div>
        <Button onClick={() => setCount((n) => n + 1)}>{t.carn}</Button>
        <div aria-live="polite">
          <div className={styles.row} aria-hidden="true">
          {Array.from({ length: Math.min(count, MAX_FLOWERS) }).map((_, i) => (
            <span key={i} style={{ '--rot': `${((i * 37) % 17) - 8}deg` }}>
              <Carnation />
            </span>
          ))}
        </div>
        {count > 0 && <p>{t.carnOk}</p>}
        </div>
      </div>
    </section>
  )
}
