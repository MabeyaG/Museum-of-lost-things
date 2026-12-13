import type { PropsWithChildren } from 'react'
import styles from './Ui.module.css'

interface TagProps {
  tone?: 'default' | 'gold' | 'oxide'
  className?: string
}

export function Tag({ children, tone = 'default', className = '' }: PropsWithChildren<TagProps>) {
  return <span className={`${styles.tag} ${styles[tone]} ${className}`}>{children}</span>
}
