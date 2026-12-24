import type { Category, CategoryId } from '../types'

/** Default category registry seeded on first run. Colors are OKLCH dots — restrained, muted. */
export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'food', name: 'Food & drinks', color: 'oklch(0.55 0.14 45)' },
  { id: 'transport', name: 'Transport', color: 'oklch(0.5 0.1 220)' },
  { id: 'housing', name: 'Housing', color: 'oklch(0.45 0.09 285)' },
  { id: 'bills', name: 'Bills & utilities', color: 'oklch(0.5 0.11 95)' },
  { id: 'health', name: 'Health', color: 'oklch(0.52 0.12 350)' },
  { id: 'shopping', name: 'Shopping', color: 'oklch(0.52 0.11 290)' },
  { id: 'entertainment', name: 'Entertainment', color: 'oklch(0.55 0.12 260)' },
  { id: 'education', name: 'Education', color: 'oklch(0.5 0.1 150)' },
  { id: 'family', name: 'Family', color: 'oklch(0.5 0.11 190)' },
  { id: 'other', name: 'Other', color: 'oklch(0.5 0.02 250)' },
]

export const DEFAULT_CATEGORY_ID: CategoryId = 'food'
/** Deletion fallback and protected category — always present. */
export const OTHER_CATEGORY_ID: CategoryId = 'other'

/** Palette offered in the manager for new categories and recoloring. */
export const CATEGORY_COLORS: string[] = [
  'oklch(0.55 0.14 45)',
  'oklch(0.5 0.1 220)',
  'oklch(0.45 0.09 285)',
  'oklch(0.5 0.11 95)',
  'oklch(0.52 0.12 350)',
  'oklch(0.52 0.11 290)',
  'oklch(0.55 0.12 260)',
  'oklch(0.5 0.1 150)',
  'oklch(0.5 0.11 190)',
  'oklch(0.55 0.12 20)',
  'oklch(0.5 0.08 300)',
  'oklch(0.52 0.06 40)',
]

export function findCategory(categories: Category[], id: CategoryId): Category | undefined {
  return categories.find(c => c.id === id)
}

export function categoryNameOf(categories: Category[], id: CategoryId): string {
  return findCategory(categories, id)?.name ?? 'Unknown'
}