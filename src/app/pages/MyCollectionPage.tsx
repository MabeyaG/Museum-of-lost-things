import { Link } from 'react-router-dom'
import { artifacts } from '../../content/artifacts'
import { ArtifactCard } from '../../components/artifact/ArtifactCard'
import { PageTransition } from '../../components/layout/PageTransition'
import { useBookmarks } from '../../hooks/useBookmarks'
import styles from './Pages.module.css'

export function MyCollectionPage() {
  const { bookmarkedIds, clearBookmarks } = useBookmarks()
  const saved = artifacts.filter((artifact) => bookmarkedIds.includes(artifact.id))

  const clear = () => {
    if (window.confirm('Remove every bookmarked artifact from My Collection?')) clearBookmarks()
  }

  return (
    <PageTransition>
      <section className={styles.myCollection} aria-labelledby="my-collection-title">
        <header className={styles.listHeader}>
          <div>
            <p className={styles.meta}>Kept on this device</p>
            <h1 id="my-collection-title">My Collection</h1>
          </div>
          {saved.length > 0 && <button type="button" onClick={clear}>Clear all</button>}
        </header>
        {saved.length ? (
          <div className={styles.savedGrid}>
            {saved.map((artifact) => <ArtifactCard key={artifact.id} artifact={artifact} />)}
          </div>
        ) : (
          <div className={styles.emptyCollection}>
            <p>You haven't kept anything yet. Everything here is waiting.</p>
            <Link to="/collection">Enter the collection</Link>
          </div>
        )}
      </section>
    </PageTransition>
  )
}
