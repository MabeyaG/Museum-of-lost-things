import styles from './Home.module.css'

export function Statement() {
  return (
    <section className={styles.statement} aria-label="Museum statement">
      <p className={styles.sectionIndex}>01 · Statement</p>
      <p className={styles.statementText}>Not everything disappears all at once.</p>
      <p className={styles.statementCopy}>Some things lose their language, their route, their reason to be maintained. Others remain in a drawer, in a child’s memory, or beneath the old name of a place.</p>
    </section>
  )
}
