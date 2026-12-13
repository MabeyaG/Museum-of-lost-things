import styles from './Ui.module.css'

interface ProgressBarProps {
  value: number
  label?: string
}

export function ProgressBar({ value, label = 'Reading progress' }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value))
  return (
    <div
      className={styles.progressTrack}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
    >
      <span className={styles.progressValue} style={{ width: `${clamped}%` }} />
    </div>
  )
}
