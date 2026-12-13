import type { Category, Veracity } from '../../types/artifact'
import { categories } from '../../content/categories'
import styles from './Collection.module.css'

interface FilterPanelProps {
  categoriesSelected: Category[]
  veracitySelected: Veracity[]
  eraFrom: string
  eraTo: string
  hasLocation: boolean
  onCategoryChange: (value: Category) => void
  onVeracityChange: (value: Veracity) => void
  onEraFromChange: (value: string) => void
  onEraToChange: (value: string) => void
  onHasLocationChange: (value: boolean) => void
  onClear: () => void
}

export function FilterPanel({
  categoriesSelected,
  veracitySelected,
  eraFrom,
  eraTo,
  hasLocation,
  onCategoryChange,
  onVeracityChange,
  onEraFromChange,
  onEraToChange,
  onHasLocationChange,
  onClear,
}: FilterPanelProps) {
  return (
    <aside className={styles.filters} aria-label="Collection filters">
      <fieldset>
        <legend>Category</legend>
        {categories.map((category) => (
          <label className={styles.check} key={category.id}>
            <input
              type="checkbox"
              checked={categoriesSelected.includes(category.id)}
              onChange={() => onCategoryChange(category.id)}
            />
            <span>{category.label}</span>
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend>Era</legend>
        <div className={styles.eraFields}>
          <label>
            <span>From</span>
            <input type="number" value={eraFrom} onChange={(event) => onEraFromChange(event.target.value)} placeholder="-1800" />
          </label>
          <label>
            <span>To</span>
            <input type="number" value={eraTo} onChange={(event) => onEraToChange(event.target.value)} placeholder="2026" />
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend>Veracity</legend>
        {(['documented', 'contested', 'illustrative'] as Veracity[]).map((veracity) => (
          <label className={styles.check} key={veracity}>
            <input
              type="checkbox"
              checked={veracitySelected.includes(veracity)}
              onChange={() => onVeracityChange(veracity)}
            />
            <span>{veracity}</span>
          </label>
        ))}
      </fieldset>

      <label className={styles.check}>
        <input type="checkbox" checked={hasLocation} onChange={(event) => onHasLocationChange(event.target.checked)} />
        <span>Location recorded</span>
      </label>

      <button className={styles.clearFilters} type="button" onClick={onClear}>Clear filters</button>
    </aside>
  )
}
