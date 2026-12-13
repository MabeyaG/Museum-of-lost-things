import { Link } from 'react-router-dom'
import { categories } from '../../content/categories'
import type { Artifact } from '../../types/artifact'
import styles from './Home.module.css'

interface CollectionIndexProps {
  artifacts: Artifact[]
}

export function CollectionIndex({ artifacts }: CollectionIndexProps) {
  return (
    <section className={styles.collectionIndex} aria-labelledby="index-title">
      <div className={styles.indexHeading}>
        <p className={styles.sectionIndex}>02 · Collection index</p>
        <h2 id="index-title">Browse by what remains</h2>
      </div>
      <div className={styles.categoryIndex}>
        {categories.map((category) => {
          const count = artifacts.filter((artifact) => artifact.category === category.id).length
          return (
            <Link key={category.id} to={`/collection?cat=${category.id}`}>
              <span className={styles.categoryNumeral}>{category.numeral}</span>
              <span>
                <strong>{category.label}</strong>
                <small>{category.description}</small>
              </span>
              <span className={styles.categoryCount}>{count} {count === 1 ? 'accession' : 'accessions'}</span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
