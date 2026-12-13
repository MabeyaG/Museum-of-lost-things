import { Link } from 'react-router-dom'
import { PageTransition } from '../../components/layout/PageTransition'
import styles from './Pages.module.css'

export function NotFoundPage() {
  return (
    <PageTransition>
      <section className={styles.notFound} aria-labelledby="not-found-title">
        <p className={styles.meta}>Catalogue 404 · Unrecovered</p>
        <h1 id="not-found-title">This page has been lost.</h1>
        <p>It may be in the collection, someday.</p>
        <Link to="/">Return to the entrance</Link>
      </section>
    </PageTransition>
  )
}
