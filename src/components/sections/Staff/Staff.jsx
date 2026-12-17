'use client'
import { useCallback, useState } from 'react'
import { useApp } from '@/context/AppContext'
import { staff } from '@/data/staff'
import { hideOnError } from '@/utils/dom'
import Section, { SectionTitle } from '@/components/ui/Section'
import Lightbox from '@/components/sections/Gallery/Lightbox'
import styles from './Staff.module.css'
import { SECTION } from '@/data/nav'

const COLORS = ['red', 'blue', 'green', 'sun']
// public/photos/staff/ad.jpg → ad-32.webp / ad-400.webp / ad-800.webp (scripts/images.mjs avtomatik yaradır)
const base = (p) => `/photos/staff/${p.photo.replace(/\.\w+$/, '')}`
const src = (p, w = 800) => `${base(p)}-${w}.webp`
const srcSet = (p) => `${src(p, 400)} 400w, ${src(p, 800)} 800w`
// kart eni: telefonda ~ekranın yarısı, kompüterdə ~1/3
const SIZES = '(max-width: 900px) 46vw, 380px'
const withPhoto = staff.filter((p) => p.photo)
const ITEMS = withPhoto.map((p) => ({ type: 'photo', src: src(p), thumb: src(p, 400) })) // Lightbox üçün (sabit massiv)

// Müəllim kollektivi: şəkil kəsilmədən, olduğu kimi bütöv göstərilir.
// Ad və vəzifə şəklin üzərində yazıldığı üçün altda təkrarlanmır (alt mətndə qalır: ekran oxuyucu və SEO üçün).
// Karta toxunanda şəkil böyük açılır (telefonda posterdəki yazılar rahat oxunsun).
export default function Staff() {
  const { t, lang } = useApp()
  const [open, setOpen] = useState(null) // withPhoto içində indeks
  const change = useCallback((i) => setOpen(i), []) // stabil: Lightbox dinləyicisi hər renderdə qurulmasın
  const label = (p) => `${p.name}, ${p.role[lang] || p.role.az}`

  return (
    <Section id={SECTION.staff} tone="staff">
      <SectionTitle>{t.stH}</SectionTitle>
      <p className={styles.lead}>{t.stLead}</p>
      <ul className={styles.grid}>
        {staff.map((p, i) => {
          const k = withPhoto.indexOf(p)
          return (
            <li key={i} className={`${styles.card} ${styles[p.color || COLORS[i % COLORS.length]]}`}>
              <button
                type="button" className={styles.photo} disabled={k < 0} onClick={() => setOpen(k)}
                aria-label={label(p)}
              >
                {/* Bulanıq fon: 32px-lik şəkil böyüdülür (~200 bayt) və özü yumşaq görünür. CSS blur() filtri zəif telefonda scroll-u ilişdirirdi. */}
                {p.photo && <img className={styles.blur} src={src(p, 32)} width="32" height="35" alt="" loading="lazy" decoding="async" aria-hidden="true" onError={hideOnError} />}
                <span className={styles.emoji} aria-hidden="true">{p.emoji}</span>
                {p.photo && <img className={styles.main} src={src(p, 400)} srcSet={srcSet(p)} sizes={SIZES} width="400" height="438" alt={label(p)} loading="lazy" decoding="async" onError={hideOnError} />}
                {p.caption && <span className={styles.ribbon}>{p.caption[lang] || p.caption.az}</span>}
              </button>
            </li>
          )
        })}
      </ul>
      <Lightbox
        items={ITEMS}
        index={open}
        title={open === null ? '' : label(withPhoto[open])}
        labels={{ close: t.lbClose, prev: t.lbPrev, next: t.lbNext }}
        onChange={change}
      />
    </Section>
  )
}
