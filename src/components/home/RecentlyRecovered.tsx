import { Link } from 'react-router-dom'
import type { Artifact } from '../../types/artifact'
import { ArtifactPlate } from '../artifact/ArtifactPlate'
import styles from './Home.module.css'

interface RecentlyRecoveredProps {
  artifacts: Artifact[]
}

export function RecentlyRecovered({ artifacts }: RecentlyRecoveredProps) {
  const recent = [...artifacts].sort((a, b) => b.recoveredOn.localeCompare(a.recoveredOn)).slice(0, 4)
  return (
    <section className={styles.recent} aria-labelledby="recent-title">
      <p className={styles.sectionIndex}>03 · Catalogue record</p>
      <h2 id="recent-title">Recently recovered</h2>
      <div className={styles.recentGrid}>
        {recent.map((artifact) => (
          <article key={artifact.id}>
            <Link to={`/collection/${artifact.slug}`}>
              <ArtifactPlate artifact={artifact} />
            </Link>
            <p className={styles.recentDate}>{artifact.recoveredOn}</p>
            <h3><Link to={`/collection/${artifact.slug}`}>{artifact.name}</Link></h3>
          </article>
        ))}
      </div>
    </section>
  )
}
