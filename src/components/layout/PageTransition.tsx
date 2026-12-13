import type { PropsWithChildren } from 'react'
import styles from './Layout.module.css'

export function PageTransition({ children }: PropsWithChildren) {
  return <div className={styles.pageTransition}>{children}</div>
}
