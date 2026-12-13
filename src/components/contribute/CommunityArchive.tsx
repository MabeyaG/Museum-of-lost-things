import { useEffect, useState } from 'react'
import type { Submission } from '../../types/submission'
import { submissionsRepository } from '../../lib/repositories'
import styles from './Contribute.module.css'

export function CommunityArchive() {
  const [items, setItems] = useState<Submission[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    void submissionsRepository.listApproved()
      .then(setItems)
      .catch(() => setError('The approved archive could not be opened.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className={styles.archive} aria-labelledby="archive-title">
      <p className={styles.sectionIndex}>Community archive</p>
      <h2 id="archive-title">Approved contributions</h2>
      {loading && <p role="status">Opening the approved record…</p>}
      {error && <p className={styles.error} role="alert">{error}</p>}
      {!loading && !error && !items.length && <p className={styles.emptyText}>No approved contributions are recorded yet.</p>}
      {!loading && items.length > 0 && (
        <div className={styles.archiveGrid}>
          {items.map((item) => (
            <article key={item.id}>
              {item.imageUrl && <img src={item.imageUrl} alt={`Submitted image for ${item.title}`} />}
              <p className={styles.archiveCategory}>{item.category.replaceAll('-', ' ')}</p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              {item.location && <small>{item.location}</small>}
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
