export type Category =
  | 'forgotten-technology'
  | 'lost-places'
  | 'vanishing-traditions'
  | 'personal-fragments'
  | 'unfinished-ambitions'

export type Veracity = 'documented' | 'contested' | 'illustrative'

export interface Artifact {
  id: string
  slug: string
  name: string
  category: Category
  period: string
  yearStart?: number
  yearEnd?: number
  location?: string
  coordinates?: { lat: number; lng: number }
  tagline: string
  description: string
  significance: string
  whyForgotten: string
  veracity: Veracity
  veracityNote: string
  related: string[]
  image: {
    src: string
    alt: string
    credit: string
    focal?: { x: number; y: number }
    fallback: 'plate'
  }
  recoveredOn: string
  tags: string[]
}
