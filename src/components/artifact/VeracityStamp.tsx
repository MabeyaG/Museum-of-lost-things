import type { Veracity } from '../../types/artifact'
import styles from './ArtifactCore.module.css'

interface VeracityStampProps {
  veracity: Veracity
  note?: string
}

export function VeracityStamp({ veracity, note }: VeracityStampProps) {
  const label = veracity === 'documented' ? 'Documented' : veracity === 'contested' ? 'Contested record' : 'Illustrative fiction'
  return (
    <div className={`${styles.veracity} ${styles[veracity]}`}>
      <span aria-label={`Veracity: ${label}`}>{label}</span>
      {note && <p>{note}</p>}
    </div>
  )
}
