import { SECTION } from '@/data/nav'
import styles from './Memorial.module.css'

const PHOTO = '/photos/vusal.jpg'

// Server komponenti: yalnız mətn və şəkil.
export default function Memorial({ t }) {
  return (
    <section id={SECTION.hero} className={styles.memorial} aria-labelledby="memorial-title">
      <img className={styles.photo} src={PHOTO} alt={t.mrl[2]} width="399" height="501" loading="lazy" decoding="async" />
      <div>
        <h2 id="memorial-title" className={styles.title}>{t.mrl[0]}</h2>
        <p className={styles.name}>{t.mrlName}</p>
        <dl className={styles.facts}>
          {t.mrlFacts.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
        <p className={styles.text}>{t.mrl[1]}</p>
        <blockquote className={styles.quote}>{t.mrlQuote}</blockquote>
        <p className={styles.medalsH}>{t.mrlMedalsH}</p>
        <ul className={styles.medals}>
          {t.mrlMedals.map((m) => <li key={m}>{m}</li>)}
        </ul>
      </div>
    </section>
  )
}
