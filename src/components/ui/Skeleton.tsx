import styles from './Ui.module.css'

interface SkeletonProps {
  label?: string
  className?: string
}

export function Skeleton({ label = 'Loading catalogue content', className = '' }: SkeletonProps) {
  return <div className={`${styles.skeleton} ${className}`} role="status" aria-label={label} />
}
