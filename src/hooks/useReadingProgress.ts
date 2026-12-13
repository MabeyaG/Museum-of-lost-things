import { useEffect, useState, type RefObject } from 'react'

export function useReadingProgress(articleRef: RefObject<HTMLElement>): number {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const article = articleRef.current
      if (!article) return
      const rect = article.getBoundingClientRect()
      const scrollable = Math.max(article.offsetHeight - window.innerHeight, 1)
      const elapsed = Math.min(scrollable, Math.max(-rect.top, 0))
      setProgress(Math.round((elapsed / scrollable) * 100))
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [articleRef])

  return progress
}
