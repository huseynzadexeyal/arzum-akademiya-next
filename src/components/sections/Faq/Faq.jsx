import { Fragment } from 'react'
import { contact, telHref } from '@/data/contact'
import { SECTION } from '@/data/nav'
import Section, { SectionTitle } from '@/components/ui/Section'
import FaqMotion from './FaqMotion'
import styles from './Faq.module.css'

// Cavablarda {tel} yazılan yer zəng linkinə çevrilir (nömrə yalnız data/contact.js-də saxlanır).
function withPhone(text) {
  return text.split('{tel}').map((part, i, all) => (
    <Fragment key={i}>
      {part}
      {i < all.length - 1 && <a className={styles.tel} href={telHref}>{contact.phone}</a>}
    </Fragment>
  ))
}

// Server komponenti. <details> özü açılıb-bağlanır; FaqMotion (kiçik client hissə) yalnız yumşaq animasiya əlavə edir.
export default function Faq({ t }) {
  return (
    <Section id={SECTION.faq} className={styles.faq}>
      <SectionTitle>{t.faqH}</SectionTitle>
      <div className={styles.list} data-faq>
        {t.faq.map(([q, a]) => (
          // `name` eyni olan <details> elementləri birlikdə açılır-bağlanır (köhnə brauzerdə hər biri ayrıca işləyir)
          <details key={q} name="faq" className={styles.item}>
            <summary>{q}</summary>
            <p>{withPhone(a)}</p>
          </details>
        ))}
      </div>
      <FaqMotion />
    </Section>
  )
}
