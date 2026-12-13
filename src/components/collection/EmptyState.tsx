import { Link } from 'react-router-dom'
import styles from './Collection.module.css'

interface EmptyStateProps {
  onClear: () => void
}

export function EmptyState({ onClear }: EmptyStateProps) {
  return (
    <section className={styles.empty} aria-labelledby="empty-title">
      <p className={styles.emptyMark}>No accession found</p>
      <h2 id="empty-title">Nothing by that name has been recovered.</h2>
      <p>Perhaps it is still lost. Try a broader term or release one of the filters.</p>
      <div className={styles.emptyActions}>
        <button type="button" onClick={onClear}>Clear all filters</button>
        <Link to="/leave-something-behind">Leave Something Behind</Link>
      </div>
    </section>
  )
}
