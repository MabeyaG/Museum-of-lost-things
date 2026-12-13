import type { Submission, SubmissionReceipt, NewSubmission } from '../../types/submission'

export interface SubmissionsRepository {
  mode: 'supabase' | 'local'
  submit(input: NewSubmission, image?: File): Promise<SubmissionReceipt>
  listApproved(): Promise<Submission[]>
  listMine(): Promise<SubmissionReceipt[]>
  removeMine(id: string): Promise<void>
}
