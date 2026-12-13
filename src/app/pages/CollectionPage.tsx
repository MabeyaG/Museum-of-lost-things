import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { artifacts } from '../../content/artifacts'
import type { Category, Veracity } from '../../types/artifact'
import { searchArtifacts } from '../../lib/search'
import { PageTransition } from '../../components/layout/PageTransition'
import { SearchBar } from '../../components/collection/SearchBar'
import { FilterPanel } from '../../components/collection/FilterPanel'
import { SortSelect, type CollectionSort } from '../../components/collection/SortSelect'
import { ResultsGrid } from '../../components/collection/ResultsGrid'
import { EmptyState } from '../../components/collection/EmptyState'
import { Skeleton } from '../../components/ui/Skeleton'
import styles from '../../components/collection/Collection.module.css'

const validCategories: Category[] = [
  'forgotten-technology', 'lost-places', 'vanishing-traditions', 'personal-fragments', 'unfinished-ambitions',
]
const validVeracity: Veracity[] = ['documented', 'contested', 'illustrative']

export function CollectionPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [queryDraft, setQueryDraft] = useState(searchParams.get('q') ?? '')
  const [query, setQuery] = useState(searchParams.get('q') ?? '')
  const [loading, setLoading] = useState(true)

  const categoryParam = searchParams.get('cat') ?? ''
  const veracityParam = searchParams.get('veracity') ?? ''
  const categoriesSelected = useMemo(() => (
    categoryParam.split(',').filter((value): value is Category => validCategories.includes(value as Category))
  ), [categoryParam])
  const veracitySelected = useMemo(() => (
    veracityParam.split(',').filter((value): value is Veracity => validVeracity.includes(value as Veracity))
  ), [veracityParam])
  const eraFrom = searchParams.get('from') ?? ''
  const eraTo = searchParams.get('to') ?? ''
  const hasLocation = searchParams.get('location') === '1'
  const rawSort = searchParams.get('sort')
  const sort: CollectionSort = rawSort === 'az' || rawSort === 'oldest' || rawSort === 'newest' || rawSort === 'recovered' || rawSort === 'relevance'
    ? rawSort
    : query ? 'relevance' : 'az'

  useEffect(() => {
    setLoading(true)
    const timeout = window.setTimeout(() => setLoading(false), 320)
    return () => window.clearTimeout(timeout)
  }, [query, categoryParam, veracityParam, eraFrom, eraTo, hasLocation, sort])

  useEffect(() => {
    const timeout = window.setTimeout(() => setQuery(queryDraft), 180)
    return () => window.clearTimeout(timeout)
  }, [queryDraft])

  useEffect(() => {
    if ((searchParams.get('q') ?? '') === query) return
    const next = new URLSearchParams(searchParams)
    if (query) next.set('q', query)
    else next.delete('q')
    setSearchParams(next, { replace: true })
  }, [query, searchParams, setSearchParams])

  const filtered = useMemo(() => {
    let results = searchArtifacts(query, artifacts)

    if (categoriesSelected.length) {
      results = results.filter((artifact) => categoriesSelected.includes(artifact.category))
    }
    if (veracitySelected.length) {
      results = results.filter((artifact) => veracitySelected.includes(artifact.veracity))
    }
    if (eraFrom !== '') {
      const from = Number(eraFrom)
      if (Number.isFinite(from)) results = results.filter((artifact) => (artifact.yearEnd ?? artifact.yearStart ?? 9999) >= from)
    }
    if (eraTo !== '') {
      const to = Number(eraTo)
      if (Number.isFinite(to)) results = results.filter((artifact) => (artifact.yearStart ?? -9999) <= to)
    }
    if (hasLocation) results = results.filter((artifact) => Boolean(artifact.location))

    return [...results].sort((a, b) => {
      if (sort === 'az') return a.name.localeCompare(b.name)
      if (sort === 'oldest') return (a.yearStart ?? 9999) - (b.yearStart ?? 9999)
      if (sort === 'newest') return (b.yearEnd ?? b.yearStart ?? -9999) - (a.yearEnd ?? a.yearStart ?? -9999)
      if (sort === 'recovered') return b.recoveredOn.localeCompare(a.recoveredOn)
      return 0
    })
  }, [categoriesSelected, veracitySelected, eraFrom, eraTo, hasLocation, query, sort])

  const updateParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(searchParams)
    if (value) next.set(key, value)
    else next.delete(key)
    setSearchParams(next)
  }

  const toggleCategory = (value: Category) => {
    const nextValues = categoriesSelected.includes(value)
      ? categoriesSelected.filter((item) => item !== value)
      : [...categoriesSelected, value]
    updateParam('cat', nextValues.join(','))
  }

  const toggleVeracity = (value: Veracity) => {
    const nextValues = veracitySelected.includes(value)
      ? veracitySelected.filter((item) => item !== value)
      : [...veracitySelected, value]
    updateParam('veracity', nextValues.join(','))
  }

  const clearAll = () => {
    setQueryDraft('')
    setQuery('')
    setSearchParams(new URLSearchParams())
  }

  return (
    <PageTransition>
      <section className={styles.page} aria-labelledby="collection-title">
        <div className={styles.headingRow}>
          <h1 id="collection-title">Collection</h1>
          <p className={styles.resultCount} role="status" aria-live="polite">
            {loading ? 'Searching the catalogue' : `${filtered.length} ${filtered.length === 1 ? 'accession' : 'accessions'}`}
          </p>
        </div>

        <div className={styles.controls}>
          <SearchBar value={queryDraft} onChange={setQueryDraft} />
          <SortSelect value={sort} hasQuery={Boolean(query)} onChange={(value) => updateParam('sort', value)} />
        </div>

        <div className={styles.layout}>
          <FilterPanel
            categoriesSelected={categoriesSelected}
            veracitySelected={veracitySelected}
            eraFrom={eraFrom}
            eraTo={eraTo}
            hasLocation={hasLocation}
            onCategoryChange={toggleCategory}
            onVeracityChange={toggleVeracity}
            onEraFromChange={(value) => updateParam('from', value)}
            onEraToChange={(value) => updateParam('to', value)}
            onHasLocationChange={(value) => updateParam('location', value ? '1' : null)}
            onClear={clearAll}
          />

          {loading ? (
            <div className={styles.skeletonGrid} aria-label="Loading collection results">
              {Array.from({ length: 6 }, (_, index) => <Skeleton key={index} />)}
            </div>
          ) : filtered.length ? (
            <ResultsGrid artifacts={filtered} query={query} returnUrl={`/collection${window.location.search}`} />
          ) : (
            <EmptyState onClear={clearAll} />
          )}
        </div>
      </section>
    </PageTransition>
  )
}
