export interface StorageEnvelope<T> {
  version: 1
  value: T
}

export interface StorageResult<T> {
  ok: boolean
  value: T
  reason?: 'unavailable' | 'corrupt' | 'quota'
}

const PREFIX = 'museum-of-lost-things'

export const storageKeys = {
  bookmarks: `${PREFIX}:bookmarks:v1`,
  submissions: `${PREFIX}:submissions:v1`,
  seen: `${PREFIX}:seen:v1`,
} as const

export function readStorage<T>(key: string, fallback: T): StorageResult<T> {
  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) return { ok: true, value: fallback }

    const parsed = JSON.parse(raw) as unknown
    if (
      typeof parsed !== 'object' ||
      parsed === null ||
      !('version' in parsed) ||
      parsed.version !== 1 ||
      !('value' in parsed)
    ) {
      return { ok: false, value: fallback, reason: 'corrupt' }
    }

    return { ok: true, value: (parsed as StorageEnvelope<T>).value }
  } catch (error) {
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      return { ok: false, value: fallback, reason: 'quota' }
    }
    return { ok: false, value: fallback, reason: 'unavailable' }
  }
}

export function writeStorage<T>(key: string, value: T): StorageResult<T> {
  try {
    const envelope: StorageEnvelope<T> = { version: 1, value }
    window.localStorage.setItem(key, JSON.stringify(envelope))
    return { ok: true, value }
  } catch (error) {
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      return { ok: false, value, reason: 'quota' }
    }
    return { ok: false, value, reason: 'unavailable' }
  }
}

export function removeStorage(key: string): StorageResult<null> {
  try {
    window.localStorage.removeItem(key)
    return { ok: true, value: null }
  } catch {
    return { ok: false, value: null, reason: 'unavailable' }
  }
}
