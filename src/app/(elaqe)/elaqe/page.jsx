import { contact, telHref, waHref } from '@/data/contact'
import styles from './elaqe.module.css'

// QR kod bu səhifəni açır: izləyici Instagram, WhatsApp və ya zəngi özü seçir.
// Nömrə və Instagram src/data/contact.js-dən gəlir (bir yerdə dəyişmək kifayətdir).
const WA_TEXT = 'Salam! Arzum Akademiya haqqında məlumat almaq istəyirəm.'

export default function Elaqe() {
  return (
    <div className={styles.page}>
      <main className={styles.card}>
        <div className={styles.flag} aria-hidden="true"><i /><i /><i /></div>
        <img className={styles.logo} src="/logo-128.webp" alt="Arzum Akademiya loqosu" width="96" height="96" />
        <h1>Arzum Akademiya</h1>
        <p className={styles.sub}>Şəhid Vüsal Məmmədov adına Uşaq İnkişaf Akademiyası · Binəqədi, Bakı</p>

        <p className={styles.ask}>Bizimlə necə əlaqə saxlamaq istəyirsiniz?</p>

        <a className={`${styles.btn} ${styles.ig}`} href={contact.instagram} rel="noreferrer">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" /></svg>
          <span>Instagram-da izləyin<small>Подписаться в Instagram</small></span>
        </a>

        <a className={`${styles.btn} ${styles.wa}`} href={`${waHref}?text=${encodeURIComponent(WA_TEXT)}`} rel="noreferrer">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z" /></svg>
          <span>WhatsApp-da yazın<small>Написать в WhatsApp</small></span>
        </a>

        <a className={`${styles.btn} ${styles.tel}`} href={telHref}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2a11.4 11.4 0 0 0 3.6.6c.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.5.6 3.6.1.3 0 .7-.2 1Z" /></svg>
          <span>{contact.phone}<small>Zəng edin · Позвонить</small></span>
        </a>

        {/* Başqa kök layout-a keçid: tam səhifə yüklənməlidir, ona görə <Link> yox, adi <a> */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className={styles.site} href="/">Sayta keçin →</a>
      </main>
    </div>
  )
}
