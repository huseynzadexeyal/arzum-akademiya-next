import { useMemo } from 'react'
import { qrSvg } from '@/utils/qr'
import styles from './QrCode.module.css'

// QR kod + ortada loqo. Kliklənəndə də həmin ünvan açılır (telefonda skan etmək mümkün olmayanda).
export default function QrCode({ value, label, downloadName, downloadText }) {
  const svg = useMemo(() => (value ? qrSvg(value) : ''), [value])
  const file = useMemo(() => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`, [svg])
  if (!value) return <div className={styles.wrap}><span className={styles.qr} aria-hidden="true" style={{ aspectRatio: '1' }} /></div>
  return (
    <div className={styles.wrap}>
      <a className={styles.qr} href={value} aria-label={label}>
        <img src={file} alt="" width="160" height="160" loading="lazy" decoding="async" />
        <img className={styles.logo} src="/logo-128.webp" alt="" width="40" height="40" loading="lazy" decoding="async" />
      </a>
      {downloadName && <a className={styles.dl} href={file} download={downloadName}>{downloadText}</a>}
    </div>
  )
}
