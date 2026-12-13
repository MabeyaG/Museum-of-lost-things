import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { artifacts } from '../../content/artifacts'
import { searchArtifacts } from '../../lib/search'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import styles from './Layout.module.css'

interface GlobalSearchProps {
  open: boolean
  onClose: () => void
}

export function GlobalSearch({ open, onClose }: GlobalSearchProps) {
  const [query, setQuery] = useState('')
  const dialogRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  useFocusTrap(dialogRef, open, onClose)

  useEffect(() => {
    if (open) {
      setQuery('')
      window.setTimeout(() => inputRef.current?.focus(), 0)
    }
  }, [open])

  const results = searchArtifacts(query, artifacts).slice(0, 8)

  if (!open) return null

  return (
    <div className={styles.searchBackdrop} role="presentation">
      <div ref={dialogRef} className={styles.searchDialog} role="dialog" aria-modal="true" aria-label="Search the museum">
        <div className={styles.searchDialogHead}>
          <label htmlFor="global-search">Search the collection</label>
          <button type="button" onClick={onClose} aria-label="Close global search">Close</button>
        </div>
        <input
          ref={inputRef}
          id="global-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search what has been lost…"
        />
        <p className={styles.searchCount} role="status" aria-live="polite">
          {query ? `${results.length} ${results.length === 1 ? 'result' : 'results'}` : 'Type to search 20 accessions'}
        </p>
        <div className={styles.searchResults}>
          {results.map((artifact) => (
            <Link key={artifact.id} to={`/collection/${artifact.slug}`} onClick={onClose}>
              <span>{artifact.id}</span>
              <strong>{artifact.name}</strong>
              <small>{artifact.period}</small>
            </Link>
          ))}
          {query && results.length === 0 && (
            <p>Nothing by that name has been recovered. Perhaps it is still lost.</p>
          )}
        </div>
      </div>
    </div>
  )
}
