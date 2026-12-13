import { useState } from 'react'
import type { Artifact } from '../../types/artifact'
import styles from './ArtifactPlate.module.css'

interface ArtifactPlateProps {
  artifact: Pick<Artifact, 'id' | 'name' | 'category' | 'period' | 'veracity' | 'image'>
  className?: string
  eager?: boolean
}

export function ArtifactPlate({ artifact, className = '', eager = false }: ArtifactPlateProps) {
  const [imageFailed, setImageFailed] = useState(false)
  const showPlate = imageFailed || artifact.veracity === 'illustrative'

  if (!showPlate) {
    return (
      <figure className={`${styles.frame} ${className}`}>
        <img
          className={styles.image}
          src={artifact.image.src}
          alt={artifact.image.alt}
          width={800}
          height={1000}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setImageFailed(true)}
        />
      </figure>
    )
  }

  return (
    <figure className={`${styles.frame} ${styles.plate} ${className}`} aria-label={`${artifact.name} typographic museum plate`}>
      <div className={styles.grid} aria-hidden="true" />
      <p className={styles.accession}>{artifact.id}</p>
      <p className={styles.category}>{artifact.category.replaceAll('-', ' ')}</p>
      <p className={styles.name}>{artifact.name}</p>
      <div className={styles.plateFooter}>
        <span>{artifact.period}</span>
        <span>{artifact.veracity}</span>
      </div>
    </figure>
  )
}
