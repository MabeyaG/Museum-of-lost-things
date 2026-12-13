import type { SubmissionReceipt } from '../../types/submission'
import { readStorage, writeStorage } from '../storage'

export const submissionReceiptsKey = 'museum-of-lost-things:submission-receipts:v1'

export function readSubmissionReceipts(): SubmissionReceipt[] {
  const result = readStorage<unknown>(submissionReceiptsKey, [])
  return Array.isArray(result.value)
    ? result.value.filter((item): item is SubmissionReceipt =>
      typeof item === 'object' && item !== null && 'id' in item && 'status' in item && 'createdAt' in item)
    : []
}

export function writeSubmissionReceipts(receipts: SubmissionReceipt[]): void {
  writeStorage(submissionReceiptsKey, receipts)
}
