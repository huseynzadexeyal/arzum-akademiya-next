import styles from './SkipLink.module.css'

// Server komponenti. Klaviatura istifadəçiləri üçün: Tab basanda "Əsas məzmuna keç" görünür.
export default function SkipLink({ t }) {
  return <a className={styles.skip} href="#main">{t.skip}</a>
}
