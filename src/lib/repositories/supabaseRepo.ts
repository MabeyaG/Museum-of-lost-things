import type { Submission, SubmissionReceipt, NewSubmission } from '../../types/submission'
import type { SubmissionsRepository } from './types'
import { supabase } from '../supabase'
import { readStorage, writeStorage } from '../storage'

interface SubmissionRow {
  id: string
  title: string
  category: Submission['category']
  description: string
  why_it_matters: string
  location: string | null
  image_path: string | null
  status: Submission['status']
  created_at: string
}

function publicUrl(path: string): string | undefined {
  if (!supabase || !path) return undefined
  return supabase.storage.from('submission-images').getPublicUrl(path).data.publicUrl
}

function rowToSubmission(row: SubmissionRow): Submission {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    description: row.description,
    whyItMatters: row.why_it_matters,
    location: row.location ?? undefined,
    imageUrl: row.image_path ? publicUrl(row.image_path) : undefined,
    createdAt: row.created_at,
    status: row.status,
  }
}

export const supabaseRepository: SubmissionsRepository = {
  mode: 'supabase',

  async submit(input: NewSubmission, image?: File): Promise<SubmissionReceipt> {
    if (!supabase) throw new Error('Supabase is not configured.')

    const id = crypto.randomUUID()
    const createdAt = new Date().toISOString()
    let imagePath: string | undefined

    if (image) {
      imagePath = `${id}/${image.name}`
      const upload = await supabase.storage.from('submission-images').upload(imagePath, image, {
        contentType: 'image/webp',
        upsert: false,
      })
      if (upload.error) throw new Error(upload.error.message)
    }

    const { error } = await supabase.from('submissions').insert({
      id,
      title: input.title,
      category: input.category,
      description: input.description,
      why_it_matters: input.whyItMatters,
      location: input.location || null,
      image_path: imagePath ?? null,
      status: 'pending',
      created_at: createdAt,
    })

    if (error) throw new Error(error.message)

    const receipt: SubmissionReceipt = { id, status: 'pending', createdAt }
    const key = 'museum-of-lost-things:submission-receipts:v1'
    const existing = readStorage<SubmissionReceipt[]>(key, [])
    writeStorage(key, [...existing.value, receipt])
    return receipt
  },

  async listApproved(): Promise<Submission[]> {
    if (!supabase) return []
    const { data, error } = await supabase
      .from('submissions')
      .select('id,title,category,description,why_it_matters,location,image_path,status,created_at')
      .eq('status', 'approved')
      .order('created_at', { ascending: false })
    if (error) throw new Error(error.message)
    return (data as SubmissionRow[] | null)?.map(rowToSubmission) ?? []
  },

  async listMine(): Promise<SubmissionReceipt[]> {
    const key = 'museum-of-lost-things:submission-receipts:v1'
    const raw = window.localStorage.getItem(key)
    if (!raw) return []
    try {
      const parsed = JSON.parse(raw) as unknown
      if (typeof parsed !== 'object' || parsed === null || !('value' in parsed)) return []
      const value = (parsed as { value: unknown }).value
      return Array.isArray(value) ? value as SubmissionReceipt[] : []
    } catch {
      return []
    }
  },

  async removeMine(id: string): Promise<void> {
    const key = 'museum-of-lost-things:submission-receipts:v1'
    const receipts = await this.listMine()
    window.localStorage.setItem(key, JSON.stringify({ version: 1, value: receipts.filter((item) => item.id !== id) }))
  },
}
