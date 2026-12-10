import styles from './Road.module.css'

const PATH = 'M70 370 C 230 400, 100 230, 262 224 S 400 90, 456 70'

// Server komponenti. Ailə → Akademiya → Məktəb yolu.
// Animasiya CSS-dədir: xətt özü çəkilir (pathLength=1 + stroke-dashoffset), dayanacaqlar növbə ilə "partlayır".
export default function Road({ labels }) {
  return (
    <svg viewBox="0 0 520 440" className={styles.road} role="img" aria-label={labels.join(' → ')}>
      <path d={PATH} pathLength="1" fill="none" className={styles.rd} stroke="#0A2540" strokeWidth="26" strokeLinecap="round" />
      <path d={PATH} fill="none" className={styles.dots} stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 14" />

      <g className={styles.pop} style={{ '--d': '0.1s' }}>
        <circle cx="70" cy="370" r="30" fill="#DC2A3E" />
        <text x="70" y="378" textAnchor="middle" fontSize="26">🏠</text>
        <text x="70" y="424" textAnchor="middle" className={styles.lbl}>{labels[0]}</text>
      </g>
      <g className={styles.pop} style={{ '--d': '1.5s' }}>
        <circle cx="262" cy="224" r="42" fill="#fff" />
        <text x="262" y="236" textAnchor="middle" fontSize="36">🌈</text>
        <text x="262" y="288" textAnchor="middle" className={styles.lbl}>{labels[1]}</text>
      </g>
      <g className={styles.pop} style={{ '--d': '2.8s' }}>
        <circle cx="456" cy="70" r="30" fill="#3F8F2B" />
        <text x="456" y="79" textAnchor="middle" fontSize="26">🎒</text>
        <text x="456" y="26" textAnchor="middle" className={styles.lbl}>{labels[2]}</text>
      </g>
    </svg>
  )
}
