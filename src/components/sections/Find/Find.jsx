'use client'
import { useState } from 'react'
import { useApp } from '@/context/AppContext'
import { contact, googleMapsHref, wazeHref } from '@/data/contact'
import { useDesktop } from '@/hooks/useDesktop'
import Button from '@/components/ui/Button'
import Lead from '@/components/ui/Lead'
import Section, { SectionTitle } from '@/components/ui/Section'
import styles from './Find.module.css'
import { SECTION } from '@/data/nav'

// Telefonda xəritəyə basanda Waze açılır (sürücü üçün rahatdır); kompüterdə xəritə səhifədə göstərilir.
export default function Find() {
  const { t } = useApp()
  const desktop = useDesktop()
  const [showMap, setShowMap] = useState(false)
  const q = encodeURIComponent(contact.mapQuery)
  return (
    <Section id={SECTION.find} tone="find" className={styles.find}>
      <SectionTitle>{t.findH}</SectionTitle>
      <Lead>{t.addr}</Lead>
      <p className={styles.about}>{t.findText}</p>
      <div className={styles.map}>
        {!desktop ? (
          <a className={styles.placeholder} href={wazeHref}>
            <span aria-hidden="true">🚗</span>{t.waze}
          </a>
        ) : showMap ? (
          <iframe
            title={t.findH}
            // Xəritə yalnız ona lazım olan icazələrlə işləyir (formalar, yönləndirmə, yükləmə və s. bağlıdır);
            // "Daha böyük xəritə" linki yeni pəncərədə açılır.
            sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
            referrerPolicy="strict-origin-when-cross-origin"
            src={`https://www.google.com/maps?q=${q}&output=embed`} />
        ) : (
          <button className={styles.placeholder} onClick={() => setShowMap(true)}>
            <span aria-hidden="true">📍</span>{t.showMap}
          </button>
        )}
      </div>
      <Button target="_blank" rel="noreferrer" href={googleMapsHref}>{desktop ? t.route : t.gmaps}</Button>
    </Section>
  )
}
