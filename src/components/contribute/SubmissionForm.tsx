import { useRef, useState, type FormEvent } from 'react'
import type { Category } from '../../types/artifact'
import type { SubmissionReceipt } from '../../types/submission'
import { categories } from '../../content/categories'
import { submissionsRepository } from '../../lib/repositories'
import { processSubmissionImage } from '../../lib/image'
import { validateSubmission, type SubmissionErrors } from '../../lib/validation'
import { readStorage, writeStorage } from '../../lib/storage'
import styles from './Contribute.module.css'

interface SubmissionFormProps {
  onSuccess: (receipt: SubmissionReceipt) => void
}

const cooldownKey = 'museum-of-lost-things:submission-cooldown:v1'

export function SubmissionForm({ onSuccess }: SubmissionFormProps) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState<Category | ''>('')
  const [description, setDescription] = useState('')
  const [whyItMatters, setWhyItMatters] = useState('')
  const [location, setLocation] = useState('')
  const [image, setImage] = useState<File | undefined>()
  const [errors, setErrors] = useState<SubmissionErrors>({})
  const [pending, setPending] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const titleRef = useRef<HTMLInputElement>(null)
  const categoryRef = useRef<HTMLSelectElement>(null)
  const descriptionRef = useRef<HTMLTextAreaElement>(null)
  const whyRef = useRef<HTMLTextAreaElement>(null)
  const locationRef = useRef<HTMLInputElement>(null)
  const imageRef = useRef<HTMLInputElement>(null)

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (pending) return

    const cooldown = readStorage<number>(cooldownKey, 0)
    const nextErrors = validateSubmission({ title, category, description, whyItMatters, location, image }, Date.now(), cooldown.value)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length) {
      if (nextErrors.title) titleRef.current?.focus()
      else if (nextErrors.category) categoryRef.current?.focus()
      else if (nextErrors.description) descriptionRef.current?.focus()
      else if (nextErrors.whyItMatters) whyRef.current?.focus()
      else if (nextErrors.location) locationRef.current?.focus()
      else imageRef.current?.focus()
      return
    }

    setPending(true)
    setSubmitError('')
    try {
      const preparedImage = image ? await processSubmissionImage(image) : undefined
      const receipt = await submissionsRepository.submit({
        title: title.trim(),
        category: category as Category,
        description: description.trim(),
        whyItMatters: whyItMatters.trim(),
        location: location.trim() || undefined,
      }, preparedImage)
      writeStorage(cooldownKey, Date.now())
      onSuccess(receipt)
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'The submission could not be saved.')
    } finally {
      setPending(false)
    }
  }

  return (
    <form className={styles.form} onSubmit={(event) => void submit(event)} noValidate>
      <div className={styles.field}>
        <label htmlFor="submission-title">Title</label>
        <input ref={titleRef} id="submission-title" value={title} onChange={(event) => setTitle(event.target.value)} aria-invalid={Boolean(errors.title)} aria-describedby={errors.title ? 'submission-title-error' : undefined} />
        {errors.title && <p id="submission-title-error" role="alert">{errors.title}</p>}
      </div>

      <div className={styles.field}>
        <label htmlFor="submission-category">Category</label>
        <select ref={categoryRef} id="submission-category" value={category} onChange={(event) => setCategory(event.target.value as Category | '')} aria-invalid={Boolean(errors.category)} aria-describedby={errors.category ? 'submission-category-error' : undefined}>
          <option value="">Choose a category</option>
          {categories.map((item) => <option value={item.id} key={item.id}>{item.label}</option>)}
        </select>
        {errors.category && <p id="submission-category-error" role="alert">{errors.category}</p>}
      </div>

      <div className={styles.field}>
        <label htmlFor="submission-description">Description</label>
        <textarea ref={descriptionRef} id="submission-description" value={description} onChange={(event) => setDescription(event.target.value)} aria-invalid={Boolean(errors.description)} aria-describedby={errors.description ? 'submission-description-error' : undefined} />
        {errors.description && <p id="submission-description-error" role="alert">{errors.description}</p>}
      </div>

      <div className={styles.field}>
        <label htmlFor="submission-why">Why it matters</label>
        <textarea ref={whyRef} id="submission-why" value={whyItMatters} onChange={(event) => setWhyItMatters(event.target.value)} aria-invalid={Boolean(errors.whyItMatters)} aria-describedby={errors.whyItMatters ? 'submission-why-error' : undefined} />
        {errors.whyItMatters && <p id="submission-why-error" role="alert">{errors.whyItMatters}</p>}
      </div>

      <div className={styles.field}>
        <label htmlFor="submission-location">Location <span>(optional)</span></label>
        <input ref={locationRef} id="submission-location" value={location} onChange={(event) => setLocation(event.target.value)} aria-invalid={Boolean(errors.location)} aria-describedby={errors.location ? 'submission-location-error' : undefined} />
        {errors.location && <p id="submission-location-error" role="alert">{errors.location}</p>}
      </div>

      <div className={styles.field}>
        <label htmlFor="submission-image">Image <span>(optional)</span></label>
        <input ref={imageRef} id="submission-image" type="file" accept="image/webp,image/jpeg,image/png" onChange={(event) => setImage(event.target.files?.[0])} aria-invalid={Boolean(errors.image)} aria-describedby={errors.image ? 'submission-image-error' : undefined} />
        {errors.image && <p id="submission-image-error" role="alert">{errors.image}</p>}
      </div>

      {submitError && <p className={styles.error} role="alert">{submitError}</p>}
      <button className={styles.submit} type="submit" disabled={pending}>{pending ? 'Preserving…' : 'Leave Something Behind'}</button>
    </form>
  )
}
