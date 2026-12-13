import styles from './Collection.module.css'

export type CollectionSort = 'relevance' | 'az' | 'oldest' | 'newest' | 'recovered'

interface SortSelectProps {
  value: CollectionSort
  hasQuery: boolean
  onChange: (value: CollectionSort) => void
}

export function SortSelect({ value, hasQuery, onChange }: SortSelectProps) {
  return (
    <label className={styles.sort}>
      <span>Sort</span>
      <select value={value} onChange={(event) => onChange(event.target.value as CollectionSort)}>
        {hasQuery && <option value="relevance">Relevance</option>}
        <option value="az">A–Z</option>
        <option value="oldest">Oldest</option>
        <option value="newest">Newest</option>
        <option value="recovered">Recently recovered</option>
      </select>
    </label>
  )
}
