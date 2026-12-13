import { Link } from 'react-router-dom'
import styles from './Home.module.css'

interface HeroProps {
  onRandom: () => void
}

export function Hero({ onRandom }: HeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="museum-title">
      <div className={styles.heroMeta}>
        <span>Est. never</span>
        <span>Accessions: 20</span>
      </div>
      <h1 id="museum-title">The Museum<br />of Lost Things</h1>
      <div className={styles.heroFooter}>
        <p>An archive that treats forgetting as a subject worth curating.</p>
        <button type="button" onClick={onRandom}>Show Me Something Forgotten</button>
        <Link to="/collection">Enter the collection</Link>
      </div>
    </section>
  )
}
