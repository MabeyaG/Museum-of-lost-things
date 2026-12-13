import styles from './Layout.module.css'

export function DemoModeBanner() {
  return (
    <aside className={styles.demoBanner} aria-label="Demo mode notice">
      <span>Demo mode</span>
      <p>Submissions are stored on this device only. Nothing is sent anywhere.</p>
    </aside>
  )
}
