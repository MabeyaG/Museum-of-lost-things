import Fuse, { type IFuseOptions } from 'fuse.js'
import type { Artifact } from '../types/artifact'

const options: IFuseOptions<Artifact> = {
  keys: ['name', 'tags', 'description', 'location', 'tagline'],
  threshold: 0.34,
  ignoreLocation: true,
  includeMatches: true,
  minMatchCharLength: 2,
}

export function searchArtifacts(query: string, artifacts: Artifact[]): Artifact[] {
  const trimmed = query.trim()
  if (!trimmed) return artifacts
  return new Fuse(artifacts, options).search(trimmed).map((result) => result.item)
}
