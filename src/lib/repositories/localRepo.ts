import type { Submission, SubmissionReceipt, NewSubmission } from '../../types/submission'
import type { SubmissionsRepository } from './types'
import { readStorage, storageKeys, writeStorage } from '../storage'

interface LocalSubmission extends Submission {
  imageUrl?: string
}

const receiptsKey = 'museum-of-lost-things:submission-receipts:v1'

function readArray<T>(key: string): T[] {
  const result = readStorage<unknown>(key, [])
  return Array.isArray(result.value) ? result.value as T[] : []
}

export const localRepository: SubmissionsRepository = {
  mode: 'local',

  async submit(input: NewSubmission, image?: File): Promise<SubmissionReceipt> {
    const id = crypto.randomUUID()
    const createdAt = new Date().toISOString()
    let imageUrl: string | undefined

    if (image) {
      imageUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error('The image could not be stored.'))
        reader.onerror = () => reject(new Error('The image could not be stored.'))
        reader.readAsDataURL(image)
      })
    }

    const submission: LocalSubmission = {
      id,
      ...input,
      imageUrl,
      createdAt,
      status: 'pending',
    }

    const submissions = readArray<LocalSubmission>(storageKeys.submissions)
    const write = writeStorage(storageKeys.submissions, [...submissions, submission])
    if (!write.ok) {
      throw new Error(write.reason === 'quota'
        ? 'Browser storage is full. Try a smaller image or remove older saved items.'
        : 'This browser blocked local storage. The submission was not saved.')
    }

    const receipt: SubmissionReceipt = { id, status: 'pending', createdAt }
    const receipts = readArray<SubmissionReceipt>(receiptsKey)
    const receiptWrite = writeStorage(receiptsKey, [...receipts, receipt])
    if (!receiptWrite.ok) {
      throw new Error('The submission was saved, but its receipt could not be stored locally.')
    }

    return receipt
  },

  async listApproved(): Promise<Submission[]> {
    return readArray<LocalSubmission>(storageKeys.submissions).filter((item) => item.status === 'approved')
  },

  async listMine(): Promise<SubmissionReceipt[]> {
    return readArray<SubmissionReceipt>(receiptsKey)
  },

  async removeMine(id: string): Promise<void> {
    const submissions = readArray<LocalSubmission>(storageKeys.submissions).filter((item) => item.id !== id)
    const receipts = readArray<SubmissionReceipt>(receiptsKey).filter((item) => item.id !== id)
    writeStorage(storageKeys.submissions, submissions)
    writeStorage(receiptsKey, receipts)
  },
}
