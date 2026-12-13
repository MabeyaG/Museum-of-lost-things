import { useState } from 'react'
import { PageTransition } from '../../components/layout/PageTransition'
import { DemoModeBanner } from '../../components/layout/DemoModeBanner'
import { SubmissionForm } from '../../components/contribute/SubmissionForm'
import { Confirmation } from '../../components/contribute/Confirmation'
import { MyReceipts } from '../../components/contribute/MyReceipts'
import { CommunityArchive } from '../../components/contribute/CommunityArchive'
import { submissionsRepository } from '../../lib/repositories'
import styles from '../../components/contribute/Contribute.module.css'
import type { SubmissionReceipt } from '../../types/submission'

export function LeavePage() {
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null)

  return (
    <PageTransition>
      {submissionsRepository.mode === 'local' && <DemoModeBanner />}
      {receipt ? (
        <Confirmation receipt={receipt} mode={submissionsRepository.mode} onAnother={() => setReceipt(null)} />
      ) : (
        <main className={styles.page}>
          <header className={styles.pageHeader}>
            <p>Visitor contribution · Leave Something Behind</p>
            <h1>What has not yet been catalogued?</h1>
          </header>
          <SubmissionForm onSuccess={setReceipt} />
        </main>
      )}
      <MyReceipts />
      <CommunityArchive />
    </PageTransition>
  )
}
