import Logo from '@/components/ui/Logo'
import styles from './Badge.module.css'

// Dönən möhür: mətn dairəsi + mərkəzdə loqo.
// Dairə ayrıca <svg>-dir: bütöv <svg>-ni brauzer GPU ilə fırladır. Əvvəl <svg> içindəki <g> fırlanırdı
// və mətn hər kadrda yenidən çəkilirdi (Sun.jsx-də şüalar da eyni səbəbdən ayrıca qatdır).
export default function Badge() {
  return (
    <div className={styles.badge} aria-hidden="true">
      <svg className={styles.ring} viewBox="0 0 120 120">
        <defs><path id="circ" d="M60 60 m-45 0 a45 45 0 1 1 90 0 a45 45 0 1 1 -90 0" /></defs>
        <text className={styles.bt} fontSize="10.5" fontFamily="Unbounded, Onest, sans-serif" fontWeight="700" letterSpacing="1.4">
          <textPath href="#circ">Arzum Akademiya • Binəqədi • Bakı • </textPath>
        </text>
      </svg>
      <Logo className={styles.logo} />
    </div>
  )
}
