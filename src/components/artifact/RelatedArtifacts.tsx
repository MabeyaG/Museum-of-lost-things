import { Link } from 'react-router-dom'
import type { Artifact } from '../../types/artifact'
import { ArtifactPlate } from './ArtifactPlate'
import styles from './ArtifactDetail.module.css'

interface RelatedArtifactsProps {
  artifacts: Artifact[]
}

export function RelatedArtifacts({ artifacts }: RelatedArtifactsProps) {
  if (!artifacts.length) return null
  return (
    <section className={styles.relatedSection} aria-labelledby="related-title">
      <p className={styles.sectionIndex}>Cross-references</p>
      <h2 id="related-title">Related recovered things</h2>
      <div className={styles.relatedGrid}>
        {artifacts.map((artifact) => (
          <article className={styles.relatedCard} key={artifact.id}>
            <Link to={`/collection/${artifact.slug}`}>
              <ArtifactPlate artifact={artifact} />
            </Link>
            <p className={styles.relatedId}>{artifact.id}</p>
            <h3><Link to={`/collection/${artifact.slug}`}>{artifact.name}</Link></h3>
          </article>
        ))}
      </div>
    </section>
  )
}
