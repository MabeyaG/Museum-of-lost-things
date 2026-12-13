import { createContext } from 'react'

export interface BookmarksContextValue {
  bookmarkedIds: string[]
  isBookmarked: (id: string) => boolean
  toggleBookmark: (id: string) => void
  removeBookmark: (id: string) => void
  clearBookmarks: () => void
  announcement: string
}

export const BookmarksContext = createContext<BookmarksContextValue | null>(null)
