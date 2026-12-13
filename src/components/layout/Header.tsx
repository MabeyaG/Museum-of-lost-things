import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { MobileNav } from './MobileNav'
import { GlobalSearch } from './GlobalSearch'
import { useBookmarks } from '../../hooks/useBookmarks'
import { useRandomArtifact } from '../../hooks/useRandomArtifact'
import styles from './Layout.module.css'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { bookmarkedIds } = useBookmarks()
  const randomArtifact = useRandomArtifact()

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.key === '/' && !(event.target instanceof HTMLInputElement)) || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k')) {
        event.preventDefault()
        setSearchOpen(true)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <Link className={styles.wordmark} to="/" aria-label="The Museum of Lost Things, entrance">
          MLT
        </Link>
        <nav className={styles.desktopNav} aria-label="Primary">
          <NavLink to="/" end>01 Entrance</NavLink>
          <NavLink to="/collection">02 Collection</NavLink>
          <NavLink to="/leave-something-behind">03 Leave Something</NavLink>
          <NavLink to="/my-collection">My Collection ({bookmarkedIds.length})</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
        <div className={styles.headerTools}>
          <button className={styles.searchButton} type="button" onClick={() => setSearchOpen(true)} aria-label="Search the museum">
            Search
          </button>
          <button className={styles.randomButton} type="button" onClick={randomArtifact}>Forgotten</button>
        </div>
        <button
          className={styles.menuButton}
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span aria-hidden="true">Menu</span>
        </button>
      </header>
      <GlobalSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
      <div id="mobile-navigation">
        <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} />
      </div>
    </>
  )
}
