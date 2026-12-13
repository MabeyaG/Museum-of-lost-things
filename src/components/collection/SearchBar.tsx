import styles from './Collection.module.css'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className={styles.searchBar}>
      <label htmlFor="collection-search">Search the collection</label>
      <div className={styles.searchInputRow}>
        <input
          id="collection-search"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search what has been lost…"
        />
        {value && (
          <button type="button" onClick={() => onChange('')} aria-label="Clear search">
            Clear
          </button>
        )}
      </div>
    </div>
  )
}
