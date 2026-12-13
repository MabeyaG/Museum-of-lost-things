import { Link } from 'react-router-dom'
import styles from './Home.module.css'

export function ContributeInvite() {
  return (
    <section className={styles.contribute} aria-labelledby="contribute-title">
      <p className={styles.sectionIndex}>05 · Public record</p>
      <h2 id="contribute-title">Leave something behind.</h2>
      <p>There are objects without accession numbers, because no museum has yet written their names.</p>
      <Link to="/leave-something-behind">Leave Something Behind</Link>
    </section>
  )
}
