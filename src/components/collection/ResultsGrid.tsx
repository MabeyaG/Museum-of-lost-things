import type { Artifact } from '../../types/artifact'
import { ArtifactCard } from '../artifact/ArtifactCard'
import styles from './Collection.module.css'

interface ResultsGridProps {
  artifacts: Artifact[]
  query: string
  returnUrl: string
}

export function ResultsGrid({ artifacts, query, returnUrl }: ResultsGridProps) {
  return (
    <div className={styles.grid}>
      {artifacts.map((artifact) => (
        <ArtifactCard
          key={artifact.id}
          artifact={artifact}
          query={query}
          filteredIds={artifacts.map((item) => item.id)}
          returnUrl={returnUrl}
        />
      ))}
    </div>
  )
}
