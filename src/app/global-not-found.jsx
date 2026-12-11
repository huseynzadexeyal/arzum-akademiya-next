import '@/styles/elaqe-base.css'
import { contact, telHref } from '@/data/contact'
import styles from './not-found.module.css'

// Səhv ünvan (404). Saytın bir neçə kök layout-u olduğu üçün (az, ru, elaqe) bu səhifə öz <html>-ini qurur.
export const metadata = {
  title: 'Səhifə tapılmadı — Arzum Akademiya',
  robots: { index: false },
}

export default function GlobalNotFound() {
  return (
    <html lang="az">
      <body className={styles.page}>
        <main className={styles.card}>
          <p className={styles.big} aria-hidden="true">🎈 404</p>
          <h1>Səhifə tapılmadı</h1>
          <p lang="ru" className={styles.ru}>Страница не найдена</p>
          <p>Bəlkə ünvan səhv yazılıb, ya da səhifə köçürülüb.</p>
          <div className={styles.links}>
            {/* Başqa kök layout-a keçid: tam səhifə yüklənməlidir, ona görə <Link> yox, adi <a> */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a className={styles.btn} href="/">Ana səhifə</a>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a className={`${styles.btn} ${styles.ghost}`} href="/ru/" lang="ru">На главную</a>
          </div>
          <p className={styles.call}>Sual üçün: <a href={telHref}>{contact.phone}</a></p>
        </main>
      </body>
    </html>
  )
}
