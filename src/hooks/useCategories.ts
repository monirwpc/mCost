import { useSyncExternalStore } from 'react'
import { categoryStore } from '../store/CategoryStore'
import type { Category, CategoryId } from '../types'

export interface UseCategoriesResult {
  categories: Category[]
  add: (name: string, color: string) => Category
  rename: (id: CategoryId, name: string) => void
  recolor: (id: CategoryId, color: string) => void
  remove: (id: CategoryId) => Category | null
  restore: (category: Category) => void
}

export function useCategories(): UseCategoriesResult {
  const categories = useSyncExternalStore(
    cb => categoryStore.subscribe(cb),
    () => categoryStore.getCategories(),
    () => categoryStore.getCategories(),
  )

  return {
    categories,
    add: categoryStore.add.bind(categoryStore),
    rename: categoryStore.rename.bind(categoryStore),
    recolor: categoryStore.recolor.bind(categoryStore),
    remove: categoryStore.remove.bind(categoryStore),
    restore: categoryStore.restore.bind(categoryStore),
  }
}