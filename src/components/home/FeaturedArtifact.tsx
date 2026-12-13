import { Link } from 'react-router-dom'
import type { Artifact } from '../../types/artifact'
import { ArtifactPlate } from '../artifact/ArtifactPlate'
import { BookmarkButton } from '../artifact/BookmarkButton'
import { VeracityStamp } from '../artifact/VeracityStamp'
import styles from './Home.module.css'

interface FeaturedArtifactProps {
  artifact: Artifact
}

export function FeaturedArtifact({ artifact }: FeaturedArtifactProps) {
  return (
    <section className={styles.featured} aria-labelledby="featured-title">
      <div className={styles.featuredImage}>
        <ArtifactPlate artifact={artifact} eager />
      </div>
      <div className={styles.featuredCopy}>
        <p className={styles.sectionIndex}>Artifact of the day · {artifact.id}</p>
        <h2 id="featured-title">{artifact.name}</h2>
        <p className={styles.featuredTagline}>{artifact.tagline}</p>
        <VeracityStamp veracity={artifact.veracity} />
        <div className={styles.featuredActions}>
          <Link to={`/collection/${artifact.slug}`}>View exhibit</Link>
          <BookmarkButton artifactId={artifact.id} />
        </div>
      </div>
    </section>
  )
}
