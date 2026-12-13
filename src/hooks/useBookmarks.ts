import { useContext } from 'react'
import { BookmarksContext, type BookmarksContextValue } from '../context/bookmarks-context'

export function useBookmarks(): BookmarksContextValue {
  const context = useContext(BookmarksContext)
  if (!context) throw new Error('useBookmarks must be used within BookmarksProvider')
  return context
}
