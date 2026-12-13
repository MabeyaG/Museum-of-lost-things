import type { AlmostForgottenItem } from '../../content/almost-forgot'
import styles from './Home.module.css'

interface AlmostForgotProps {
  items: AlmostForgottenItem[]
}

export function AlmostForgot({ items }: AlmostForgotProps) {
  return (
    <section className={styles.almostForgot} aria-labelledby="almost-title">
      <div className={styles.almostHeading}>
        <p className={styles.sectionIndex}>04 · Marginalia</p>
        <h2 id="almost-title">Things we almost forgot</h2>
      </div>
      <div className={styles.almostList}>
        {items.map((item, index) => (
          <article key={item.id}>
            <span className={styles.almostNumber}>{String(index + 1).padStart(2, '0')}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <small>{item.period}</small>
          </article>
        ))}
      </div>
    </section>
  )
}
