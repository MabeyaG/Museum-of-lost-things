import { isSupabaseConfigured } from '../supabase'
import { localRepository } from './localRepo'
import { supabaseRepository } from './supabaseRepo'
import type { SubmissionsRepository } from './types'

export const submissionsRepository: SubmissionsRepository = isSupabaseConfigured
  ? supabaseRepository
  : localRepository

export const dataMode = submissionsRepository.mode
