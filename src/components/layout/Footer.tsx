import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useRandomArtifact } from '../../hooks/useRandomArtifact'
import { submissionsRepository } from '../../lib/repositories'
import { lostThingsLines } from '../../content/lost-things'
import styles from './Layout.module.css'

export function Footer() {
  const randomArtifact = useRandomArtifact()
  const [lineIndex, setLineIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const interval = window.setInterval(() => {
      setLineIndex((current) => (current + 1) % lostThingsLines.length)
    }, 7000)
    return () => window.clearInterval(interval)
  }, [])
  return (
    <footer className={styles.footer}>
      <div className={styles.footerTop}>
        <Link className={styles.footerMark} to="/">MUSEUM</Link>
        <p>{submissionsRepository.mode === 'supabase'
          ? 'Visitor submissions are sent for moderation.'
          : 'Demo mode. Submissions stay on this device.'}</p>
      </div>
      <div className={styles.footerBottom}>
        <nav aria-label="Footer">
          <Link to="/">Entrance</Link>
          <Link to="/collection">Collection</Link>
          <Link to="/my-collection">My Collection</Link>
          <Link to="/about">About</Link>
          <button type="button" onClick={randomArtifact}>Show Me Something Forgotten</button>
        </nav>
        <p className={styles.lostLine}>{lostThingsLines[lineIndex]}</p>
      </div>
    </footer>
  )
}
