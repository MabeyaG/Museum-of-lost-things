import { Link } from 'react-router-dom'
import type { Artifact } from '../../types/artifact'
import { categoryById } from '../../content/categories'
import { ArtifactPlate } from './ArtifactPlate'
import { BookmarkButton } from './BookmarkButton'
import { VeracityStamp } from './VeracityStamp'
import styles from './ArtifactCore.module.css'

interface ArtifactCardProps {
  artifact: Artifact
  query?: string
  filteredIds?: string[]
  returnUrl?: string
}

function Highlight({ text, query }: { text: string; query: string }) {
  const trimmed = query.trim()
  if (!trimmed) return <>{text}</>
  const index = text.toLocaleLowerCase().indexOf(trimmed.toLocaleLowerCase())
  if (index < 0) return <>{text}</>
  return <>{text.slice(0, index)}<mark>{text.slice(index, index + trimmed.length)}</mark>{text.slice(index + trimmed.length)}</>
}

export function ArtifactCard({ artifact, query = '', filteredIds, returnUrl }: ArtifactCardProps) {
  return (
    <article className={styles.card}>
      <Link
        className={styles.imageLink}
        to={`/collection/${artifact.slug}`}
        state={{ overlay: true, filteredIds, returnUrl }}
        aria-label={`Read ${artifact.name}`}
      >
        <ArtifactPlate artifact={artifact} />
      </Link>
      <div className={styles.cardMeta}>
        <p className={styles.catalogue}>{artifact.id} · {categoryById[artifact.category].label}</p>
        <VeracityStamp veracity={artifact.veracity} />
      </div>
      <h2 className={styles.cardTitle}><Link to={`/collection/${artifact.slug}`} state={{ overlay: true, filteredIds, returnUrl }}><Highlight text={artifact.name} query={query} /></Link></h2>
      <p className={styles.tagline}><Highlight text={artifact.tagline} query={query} /></p>
      <BookmarkButton artifactId={artifact.id} />
    </article>
  )
}
