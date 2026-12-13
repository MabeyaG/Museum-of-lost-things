import { useMemo } from 'react'
import type { Artifact } from '../types/artifact'

function hashDate(dateKey: string): number {
  let hash = 2166136261
  for (let index = 0; index < dateKey.length; index += 1) {
    hash ^= dateKey.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

export function useArtifactOfTheDay(artifacts: Artifact[]): Artifact | undefined {
  return useMemo(() => {
    if (!artifacts.length) return undefined
    const now = new Date()
    const dateKey = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-')
    return artifacts[hashDate(dateKey) % artifacts.length]
  }, [artifacts])
}
