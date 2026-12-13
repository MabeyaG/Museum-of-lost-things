import type { Category } from '../types/artifact'

export interface SubmissionErrors {
  title?: string
  category?: string
  description?: string
  whyItMatters?: string
  location?: string
  image?: string
}

export const submissionCategoryIds: Category[] = [
  'forgotten-technology',
  'lost-places',
  'vanishing-traditions',
  'personal-fragments',
  'unfinished-ambitions',
]

export function validateSubmission(input: {
  title: string
  category: string
  description: string
  whyItMatters: string
  location: string
  image?: File
}, now = Date.now(), lastSubmissionAt = 0): SubmissionErrors {
  const errors: SubmissionErrors = {}

  if (!input.title.trim()) errors.title = 'A title is required.'
  else if (input.title.trim().length < 3) errors.title = 'Use at least 3 characters.'
  else if (input.title.length > 120) errors.title = 'Keep the title to 120 characters.'

  if (!submissionCategoryIds.includes(input.category as Category)) {
    errors.category = 'Choose a category.'
  }

  if (!input.description.trim()) errors.description = 'A description is required.'
  else if (input.description.trim().length < 20) errors.description = 'Use at least 20 characters.'
  else if (input.description.length > 2000) errors.description = 'Keep the description to 2000 characters.'

  if (!input.whyItMatters.trim()) errors.whyItMatters = 'Explain why it matters.'
  else if (input.whyItMatters.trim().length < 20) errors.whyItMatters = 'Use at least 20 characters.'
  else if (input.whyItMatters.length > 1000) errors.whyItMatters = 'Keep this note to 1000 characters.'

  if (input.location.length > 120) errors.location = 'Keep the location to 120 characters.'

  if (input.image) {
    if (!['image/webp', 'image/jpeg', 'image/png'].includes(input.image.type)) {
      errors.image = 'Use a WebP, JPEG, or PNG image.'
    } else if (input.image.size > 2 * 1024 * 1024) {
      errors.image = 'The image must be no larger than 2 MB.'
    }
  }

  if (lastSubmissionAt > 0 && now - lastSubmissionAt < 30_000) {
    errors.title = 'Please wait 30 seconds before another submission.'
  }

  return errors
}
