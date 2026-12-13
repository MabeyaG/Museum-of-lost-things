import { useEffect, useState } from 'react'
import type { SubmissionReceipt } from '../../types/submission'
import { submissionsRepository } from '../../lib/repositories'
import styles from './Contribute.module.css'

export function MyReceipts() {
  const [receipts, setReceipts] = useState<SubmissionReceipt[]>([])
  const [error, setError] = useState('')

  const load = async () => {
    try {
      setReceipts(await submissionsRepository.listMine())
    } catch {
      setError('Your local receipts could not be opened.')
    }
  }

  useEffect(() => { void load() }, [])

  const remove = async (id: string) => {
    await submissionsRepository.removeMine(id)
    await load()
  }

  if (error) return <p className={styles.error} role="alert">{error}</p>

  return (
    <section className={styles.receipts} aria-labelledby="receipts-title">
      <p className={styles.sectionIndex}>My receipts</p>
      <h2 id="receipts-title">Kept on this device</h2>
      {receipts.length ? (
        <ul>
          {receipts.map((receipt) => (
            <li key={receipt.id}>
              <div>
                <span>{receipt.status === 'pending' ? 'Awaiting review' : receipt.status}</span>
                <time dateTime={receipt.createdAt}>{new Date(receipt.createdAt).toLocaleDateString()}</time>
              </div>
              <button type="button" onClick={() => void remove(receipt.id)} aria-label="Remove receipt from this device">Remove</button>
            </li>
          ))}
        </ul>
      ) : <p className={styles.emptyText}>No submissions have been recorded on this device.</p>}
    </section>
  )
}
