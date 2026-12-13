import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { artifacts } from '../content/artifacts'
import { readStorage, storageKeys, writeStorage } from '../lib/storage'

function readSeenIds(): string[] {
  const result = readStorage<unknown>(storageKeys.seen, [])
  return Array.isArray(result.value)
    ? result.value.filter((item): item is string => typeof item === 'string')
    : []
}

export function useRandomArtifact() {
  const navigate = useNavigate()
  const location = useLocation()

  return useCallback(() => {
    const currentSlug = location.pathname.startsWith('/collection/')
      ? location.pathname.slice('/collection/'.length)
      : undefined

    const seen = readSeenIds()
    let available = artifacts.filter((artifact) => artifact.slug !== currentSlug)
    const unseen = available.filter((artifact) => !seen.includes(artifact.id))
    if (unseen.length) available = unseen
    if (!available.length) return

    const chosen = available[Math.floor(Math.random() * available.length)]
    writeStorage(storageKeys.seen, [...new Set([...seen, chosen.id])])
    navigate(`/collection/${chosen.slug}`)
  }, [location.pathname, navigate])
}
