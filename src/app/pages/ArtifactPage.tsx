import { useCallback, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { artifacts, getArtifactBySlug } from '../../content/artifacts'
import { categoryById } from '../../content/categories'
import { ArtifactPlate } from '../../components/artifact/ArtifactPlate'
import { BookmarkButton } from '../../components/artifact/BookmarkButton'
import { VeracityStamp } from '../../components/artifact/VeracityStamp'
import { RelatedArtifacts } from '../../components/artifact/RelatedArtifacts'
import { ArtifactNav } from '../../components/artifact/ArtifactNav'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { PageTransition } from '../../components/layout/PageTransition'
import { useReadingProgress } from '../../hooks/useReadingProgress'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import styles from '../../components/artifact/ArtifactDetail.module.css'

interface OverlayState {
  overlay?: boolean
  filteredIds?: string[]
  returnUrl?: string
}

export function ArtifactPage() {
  const { slug } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const articleRef = useRef<HTMLElement>(null)
  const dialogRef = useRef<HTMLElement>(null)
  const state = (location.state as OverlayState | null) ?? {}
  const isOverlay = Boolean(state.overlay)
  const artifact = slug ? getArtifactBySlug(slug) : undefined
  const progress = useReadingProgress(articleRef)
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle')

  const closeOverlay = useCallback(() => {
    navigate(state.returnUrl ?? '/collection', { replace: true })
  }, [navigate, state.returnUrl])

  useFocusTrap(dialogRef, isOverlay, closeOverlay)

  if (!artifact) {
    return (
      <PageTransition>
        <section className={styles.notFound}>
          <p>Catalogue entry unrecovered</p>
          <h1>This exhibit is lost.</h1>
          <Link to="/collection">Return to the collection</Link>
        </section>
      </PageTransition>
    )
  }

  const navigationIds = state.filteredIds?.length
    ? state.filteredIds
    : artifacts.map((item) => item.id)
  const currentIndex = navigationIds.indexOf(artifact.id)
  const previous = currentIndex > 0
    ? artifacts.find((item) => item.id === navigationIds[currentIndex - 1])
    : undefined
  const next = currentIndex >= 0 && currentIndex < navigationIds.length - 1
    ? artifacts.find((item) => item.id === navigationIds[currentIndex + 1])
    : undefined
  const related = artifact.related
    .map((id) => artifacts.find((item) => item.id === id))
    .filter((item): item is typeof artifacts[number] => Boolean(item))
  const words = `${artifact.description} ${artifact.significance} ${artifact.whyForgotten} ${artifact.veracityNote}`.trim().split(/\s+/).length
  const minutes = Math.max(1, Math.ceil(words / 180))

  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: artifact.name, text: artifact.tagline, url })
      } else {
        await navigator.clipboard.writeText(url)
        setCopyState('copied')
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
      setCopyState('error')
    }
  }

  const content = (
    <article ref={articleRef} className={`${styles.detail} ${isOverlay ? styles.overlayDetail : ''}`}>
      <ProgressBar value={progress} />
      {isOverlay && (
        <button className={styles.close} type="button" onClick={closeOverlay} aria-label="Close exhibit overlay">
          Close ×
        </button>
      )}

      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.accession}>{artifact.id} · {categoryById[artifact.category].label}</p>
          <h1>{artifact.name}</h1>
          <p className={styles.tagline}>{artifact.tagline}</p>
          <div className={styles.actions}>
            <BookmarkButton artifactId={artifact.id} />
            <button className={styles.share} type="button" onClick={share}>Copy or share link</button>
            <span className={styles.minutes} aria-live="polite">{minutes} min remaining</span>
          </div>
          {copyState !== 'idle' && (
            <p className={styles.copyStatus} role="status">
              {copyState === 'copied' ? 'Link copied.' : 'The link could not be copied.'}
            </p>
          )}
        </div>
        <figure className={styles.heroImage}>
          <ArtifactPlate artifact={artifact} eager />
          <figcaption>{artifact.image.credit}</figcaption>
        </figure>
      </header>

      <div className={styles.plateMeta}>
        <dl>
          <div><dt>Period</dt><dd>{artifact.period}</dd></div>
          {artifact.location && <div><dt>Provenance</dt><dd>{artifact.location}</dd></div>}
          <div><dt>Category</dt><dd>{categoryById[artifact.category].label}</dd></div>
        </dl>
        <VeracityStamp veracity={artifact.veracity} note={artifact.veracityNote} />
      </div>

      <div className={styles.articleSections}>
        <section>
          <p className={styles.sectionIndex}>01</p>
          <h2>Description</h2>
          {artifact.description.split('\n\n').map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>
        <section>
          <p className={styles.sectionIndex}>02</p>
          <h2>Significance</h2>
          <p>{artifact.significance}</p>
        </section>
        <section>
          <p className={styles.sectionIndex}>03</p>
          <h2>Why it disappeared</h2>
          <p>{artifact.whyForgotten}</p>
        </section>
        <section className={styles.veracitySection}>
          <p className={styles.sectionIndex}>04</p>
          <h2>Veracity note</h2>
          <p>{artifact.veracityNote}</p>
        </section>
      </div>

      <RelatedArtifacts artifacts={related} />
      <ArtifactNav previous={previous} next={next} filteredIds={navigationIds} returnUrl={state.returnUrl} overlay={isOverlay} />
    </article>
  )

  if (isOverlay) {
    return (
      <div className={styles.overlayBackdrop} role="presentation">
        <section ref={dialogRef} className={styles.overlayDialog} role="dialog" aria-modal="true" aria-label={artifact.name}>
          {content}
        </section>
      </div>
    )
  }

  return <PageTransition>{content}</PageTransition>
}
