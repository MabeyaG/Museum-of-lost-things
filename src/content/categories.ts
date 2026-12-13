import type { Category } from '../types/artifact'

export interface CategoryDefinition {
  id: Category
  label: string
  numeral: string
  description: string
}

export const categories: CategoryDefinition[] = [
  {
    id: 'forgotten-technology',
    label: 'Forgotten Technology',
    numeral: 'I',
    description: 'Machines, networks, and methods that once ordered daily life.',
  },
  {
    id: 'lost-places',
    label: 'Lost Places',
    numeral: 'II',
    description: 'Settlements and landscapes altered by departure, disaster, or time.',
  },
  {
    id: 'vanishing-traditions',
    label: 'Vanishing Traditions',
    numeral: 'III',
    description: 'Languages, crafts, and occupations carried between people.',
  },
  {
    id: 'personal-fragments',
    label: 'Personal Fragments',
    numeral: 'IV',
    description: 'Fictional objects standing for memories that might have belonged to anyone.',
  },
  {
    id: 'unfinished-ambitions',
    label: 'Unfinished Ambitions',
    numeral: 'V',
    description: 'Ideas interrupted before they became what their makers intended.',
  },
]

export const categoryById = Object.fromEntries(
  categories.map((category) => [category.id, category]),
) as Record<Category, CategoryDefinition>
