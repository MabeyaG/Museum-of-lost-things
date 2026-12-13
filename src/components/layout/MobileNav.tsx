import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import styles from './Layout.module.css'

interface MobileNavProps {
  open: boolean
  onClose: () => void
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panelRef.current?.querySelector<HTMLAnchorElement>('a')?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab') return

      const focusable = panelRef.current?.querySelectorAll<HTMLElement>('a, button')
      if (!focusable?.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className={styles.mobileNav} role="dialog" aria-modal="true" aria-label="Museum navigation">
      <div ref={panelRef} className={styles.mobilePanel}>
        <button className={styles.closeButton} type="button" onClick={onClose} aria-label="Close navigation">
          <span aria-hidden="true">×</span>
        </button>
        <nav aria-label="Mobile">
          <NavLink to="/" end onClick={onClose}>01 — Entrance</NavLink>
          <NavLink to="/collection" onClick={onClose}>02 — Collection</NavLink>
          <NavLink to="/leave-something-behind" onClick={onClose}>03 — Leave Something</NavLink>
          <NavLink to="/my-collection" onClick={onClose}>My Collection</NavLink>
          <NavLink to="/about" onClick={onClose}>About</NavLink>
        </nav>
        <p className={styles.mobileHonesty}>A local-first museum. No account is required.</p>
      </div>
    </div>
  )
}
