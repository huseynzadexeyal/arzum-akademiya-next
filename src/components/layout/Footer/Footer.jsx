'use client'
import { useApp } from '@/context/AppContext'
import { contact, telHref } from '@/data/contact'
import QrCode from '@/components/ui/QrCode'
import Icon from '@/components/ui/Icon'
import { siteUrl } from '@/utils/qr'
import { SITE } from '@/lib/site'
import { useClientValue } from '@/hooks/useClientValue'
import styles from './Footer.module.css'

const BUILD_YEAR = new Date().getFullYear()

export default function Footer() {
  const { t } = useApp()
  // NEXT_PUBLIC_SITE_URL varsa QR build zamanı hazırdır; yoxdursa brauzerdə açıq olan ünvandan qurulur
  const base = useClientValue(siteUrl, SITE)
  const year = useClientValue(() => new Date().getFullYear(), BUILD_YEAR)
  return (
    <footer className={styles.foot}>
      <div className={styles.info}>
        <p>{t.center}</p>
        <address className={styles.addr}>{t.addr}, {t.city}</address>
        <p className={styles.links}>
          <a className={`${styles.link} ${styles.tel}`} href={telHref}>
            <span className={styles.ico}><Icon name="phone" size={18} /></span>{contact.phone}
          </a>
          <a className={`${styles.link} ${styles.ig}`} href={contact.instagram} target="_blank" rel="noreferrer">
            <span className={styles.ico}><Icon name="instagram" size={18} /></span>Instagram
          </a>
        </p>
        <small>© {year} Arzum Akademiya</small>
      </div>

      {/* QR → /elaqe/ səhifəsi: skan edən Instagram və ya WhatsApp-ı özü seçir */}
      <div className={styles.qrBox}>
        <QrCode value={base ? `${base}/elaqe/` : ''} label={t.qrTitle} downloadName="arzum-akademiya-qr.svg" downloadText={t.qrSave} />
        <div className={styles.qrText}>
          <b>{t.qrTitle}</b>
          <span>{t.qrHint}</span>
        </div>
      </div>
    </footer>
  )
}
