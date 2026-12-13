import { useBookmarks } from '../../hooks/useBookmarks'
import styles from './ArtifactCore.module.css'

interface BookmarkButtonProps {
  artifactId: string
  label?: string
}

export function BookmarkButton({ artifactId, label = 'My Collection' }: BookmarkButtonProps) {
  const { isBookmarked, toggleBookmark } = useBookmarks()
  const saved = isBookmarked(artifactId)

  return (
    <button
      className={`${styles.bookmark} ${saved ? styles.saved : ''}`}
      type="button"
      aria-pressed={saved}
      aria-label={`${saved ? 'Remove from' : 'Add to'} ${label}`}
      onClick={() => toggleBookmark(artifactId)}
    >
      <span aria-hidden="true" className={styles.mark}>{saved ? '×' : '+'}</span>
      <span>{saved ? 'Kept' : 'Keep'}</span>
    </button>
  )
}
