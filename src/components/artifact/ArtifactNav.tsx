import { Link } from 'react-router-dom'
import type { Artifact } from '../../types/artifact'
import styles from './ArtifactDetail.module.css'

interface ArtifactNavProps {
  previous?: Artifact
  next?: Artifact
  filteredIds?: string[]
  returnUrl?: string
  overlay?: boolean
}

export function ArtifactNav({ previous, next, filteredIds, returnUrl, overlay }: ArtifactNavProps) {
  return (
    <nav className={styles.artifactNav} aria-label="Previous and next exhibits">
      {previous ? (
        <Link to={`/collection/${previous.slug}`} state={{ overlay, filteredIds, returnUrl }}>
          <span>Previous exhibit</span>
          <strong>{previous.name}</strong>
        </Link>
      ) : <span />}
      {next ? (
        <Link to={`/collection/${next.slug}`} state={{ overlay, filteredIds, returnUrl }}>
          <span>Next exhibit</span>
          <strong>{next.name}</strong>
        </Link>
      ) : <span />}
    </nav>
  )
}
