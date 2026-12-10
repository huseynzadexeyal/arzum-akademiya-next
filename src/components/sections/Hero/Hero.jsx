import Button from '@/components/ui/Button'
import Lead from '@/components/ui/Lead'
import Badge from './Badge'
import Road from './Road'
import Sun from './Sun'
import Moon from './Moon'
import styles from './Hero.module.css'
import { SECTION } from '@/data/nav'

// Server komponenti: mətn və düymələr hazır HTML-dir. Günəş, ay və yol — client "adacıqları".
export default function Hero({ t }) {
  return (
    <section id={SECTION.top} className={styles.hero}>
      <Sun />
      <Moon />
      <Badge />
      <div className={styles.content}>
        <p className={styles.kicker}>{t.kicker}</p>
        {/* Sözlər bir-bir aşağıdan qalxır. Animasiya CSS-dədir: JS yüklənməsini gözləmir (başlıq dərhal görünür),
            sözlər arasında real boşluq var (Google və ekran oxuyucu başlığı düz oxuyur). */}
        <h1 className={styles.title}>
          {t.h1.split(' ').map((word, i) => (
            <span key={i}>
              {i > 0 && ' '}
              <span className={styles.wm} style={{ '--i': i }}><span>{word}</span></span>
            </span>
          ))}
        </h1>
        <Lead>{t.lead}</Lead>
        <div className={styles.cta}>
          <Button href={`#${SECTION.enroll}`} data-confetti>{t.cta1}</Button>
          <Button href={`#${SECTION.activities}`} variant="ghost">{t.cta2}</Button>
        </div>
      </div>
      <Road labels={t.road} />
    </section>
  )
}
