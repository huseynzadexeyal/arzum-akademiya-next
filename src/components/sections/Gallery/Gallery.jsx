'use client'
import { useCallback, useState } from 'react'
import { useApp } from '@/context/AppContext'
import { contact } from '@/data/contact'
import Button from '@/components/ui/Button'
import Section, { SectionTitle } from '@/components/ui/Section'
import Lightbox from './Lightbox'
import styles from './Gallery.module.css'
import { SECTION } from '@/data/nav'
import { hideOnError } from '@/utils/dom'

const countText = (items, soon) => {
  const p = items.filter((x) => x.type === 'photo').length
  const v = items.length - p
  const parts = []
  if (p) parts.push(`📷 ${p}`)
  if (v) parts.push(`🎬 ${v}`)
  return parts.length ? parts.join(' · ') : soon
}

// Bayram albomları: albomun üstünə basanda şəkillər və videolar açılır.
export default function Gallery({ albums: ALBUMS = [] }) {
  const { t } = useApp()
  const [open, setOpen] = useState(null) // { a: albom, i: şəkil nömrəsi }
  const album = open ? ALBUMS[open.a] : null
  const hasMedia = ALBUMS.some((a) => a.items.length > 0)
  // stabil funksiya: Lightbox-un klaviatura dinləyicisi hər renderdə yenidən qurulmasın
  const change = useCallback((i) => setOpen((o) => (i === null || !o ? null : { ...o, i })), [])

  return (
    <Section id={SECTION.gallery} tone="gallery">
      <SectionTitle>{t.galH}</SectionTitle>
      <p className={styles.lead}>{hasMedia ? t.galLead : t.galEmpty}</p>
      {/* Bütün bayram albomları görünür: boş albom "Tezliklə" nişanı ilə (bayram təqvimi kimi də işləyir) */}
      <div className={styles.gal}>
        {ALBUMS.map((a, k) => {
          const cover = a.items.find((x) => x.thumb) // ilk şəkil və ya videonun üz şəkli
          const soon = !a.items.length
          return (
            <button key={a.slug} className={`${styles.item} ${styles[`c${k % 6}`]} ${soon ? styles.soon : ''}`} onClick={() => setOpen({ a: k, i: 0 })}>
              <i className={styles.emoji} aria-hidden="true">{a.emoji}</i>
              {cover && <img src={cover.thumb} alt={`${t.albums[k][1]}, Arzum Akademiya`} width="480" height="480" loading="lazy" decoding="async" onError={hideOnError} />}
              <span><b>{t.albums[k][0]}</b><small>{countText(a.items, t.galSoon)}</small></span>
            </button>
          )
        })}
      </div>
      <Button variant="ghost" href={contact.instagram} target="_blank" rel="noreferrer">{t.galMore}</Button>
      <Lightbox
        items={album ? album.items : []}
        index={open ? open.i : null}
        title={album ? t.albums[open.a][1] : ''}
        emoji={album ? album.emoji : ''}
        empty={t.galEmpty}
        labels={{ close: t.lbClose, prev: t.lbPrev, next: t.lbNext }}
        onChange={change}
      />
    </Section>
  )
}
