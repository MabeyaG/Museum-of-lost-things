import type { Category } from './artifact'

export type SubmissionStatus = 'pending' | 'approved' | 'rejected'

export interface Submission {
  id: string
  title: string
  category: Category
  description: string
  whyItMatters: string
  location?: string
  imageUrl?: string
  createdAt: string
  status: SubmissionStatus
}

export interface NewSubmission {
  title: string
  category: Category
  description: string
  whyItMatters: string
  location?: string
}

export interface SubmissionReceipt {
  id: string
  status: SubmissionStatus
  createdAt: string
}
