import { Link } from 'react-router-dom'
import type { SubmissionReceipt } from '../../types/submission'
import styles from './Contribute.module.css'

interface ConfirmationProps {
  receipt: SubmissionReceipt
  mode: 'supabase' | 'local'
  onAnother: () => void
}

export function Confirmation({ receipt, mode, onAnother }: ConfirmationProps) {
  const reference = `VIS-${receipt.id.replaceAll('-', '').slice(0, 6).toUpperCase()}`
  return (
    <section className={styles.confirmation} aria-labelledby="confirmation-title">
      <div className={styles.slip}>
        <p className={styles.slipId}>Visitor accession · {reference}</p>
        <h1 id="confirmation-title">{mode === 'supabase' ? 'Received for review.' : 'Preserved in this browser.'}</h1>
        <p>{mode === 'supabase'
          ? 'It will appear in the archive after review.'
          : 'Stored on this device only. Nothing has been sent anywhere.'}</p>
        <button type="button" onClick={onAnother}>Leave another thing</button>
        <Link to="/collection">Return to the collection</Link>
      </div>
    </section>
  )
}
