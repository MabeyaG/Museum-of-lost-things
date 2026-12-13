import { useEffect, useMemo, useState, type PropsWithChildren } from 'react'
import { readStorage, storageKeys, writeStorage } from '../lib/storage'
import { BookmarksContext, type BookmarksContextValue } from './bookmarks-context'

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string')
}

export function BookmarksProvider({ children }: PropsWithChildren) {
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    const result = readStorage<unknown>(storageKeys.bookmarks, [])
    return isStringArray(result.value) ? result.value : []
  })
  const [announcement, setAnnouncement] = useState('')

  useEffect(() => {
    writeStorage(storageKeys.bookmarks, bookmarkedIds)
  }, [bookmarkedIds])

  const value = useMemo<BookmarksContextValue>(() => ({
    bookmarkedIds,
    isBookmarked: (id) => bookmarkedIds.includes(id),
    toggleBookmark: (id) => {
      const removing = bookmarkedIds.includes(id)
      setBookmarkedIds((current) =>
        removing ? current.filter((item) => item !== id) : [...current, id],
      )
      setAnnouncement(removing ? 'Artifact removed from My Collection.' : 'Artifact added to My Collection.')
    },
    removeBookmark: (id) => {
      setBookmarkedIds((current) => current.filter((item) => item !== id))
      setAnnouncement('Artifact removed from My Collection.')
    },
    clearBookmarks: () => {
      setBookmarkedIds([])
      setAnnouncement('All bookmarked artifacts removed.')
    },
    announcement,
  }), [announcement, bookmarkedIds])

  return (
    <BookmarksContext.Provider value={value}>
      {children}
      <div className="sr-only" role="status" aria-live="polite">{announcement}</div>
    </BookmarksContext.Provider>
  )
}
