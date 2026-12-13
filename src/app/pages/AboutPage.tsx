import { Link } from 'react-router-dom'
import { PageTransition } from '../../components/layout/PageTransition'
import { submissionsRepository } from '../../lib/repositories'
import styles from './Pages.module.css'

export function AboutPage() {
  const supabaseMode = submissionsRepository.mode === 'supabase'
  return (
    <PageTransition>
      <article className={styles.about}>
        <header>
          <p className={styles.meta}>Museum statement · Method</p>
          <h1>Forgetting is also an archive.</h1>
        </header>

        <section>
          <h2>What we preserve</h2>
          <p>The Museum of Lost Things collects disappearing technologies, altered places, vanishing practices, private fragments, and unfinished ambitions. The record distinguishes historical documentation from contested interpretation and invented illustration.</p>
        </section>

        <section>
          <h2>Where things live</h2>
          <p>{supabaseMode
            ? 'Curated entries live in the application code. Approved visitor submissions come from Supabase.'
            : 'This is demo mode. Visitor submissions are kept in this browser using localStorage and are not sent anywhere.'}</p>
          <p>Bookmarks and seen history are always per-device. No visitor account is created.</p>
        </section>

        <section>
          <h2>Moderation and limits</h2>
          <p>In Supabase mode, submissions first have pending status and remain outside the public archive until the museum owner approves them in the dashboard. Uploaded images use a public-read bucket with random paths and can be fetched by URL before approval.</p>
          <p>Free-tier quotas, project inactivity, storage limits, bandwidth, and anonymous-upload spam remain operational limits. Manual approval and database constraints are the current protections.</p>
        </section>

        <Link to="/leave-something-behind">Leave Something Behind</Link>
      </article>
    </PageTransition>
  )
}
