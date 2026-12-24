import type { Category, CategoryId } from '../types'
import { readJSON, writeJSON } from './storage'
import { DEFAULT_CATEGORIES, OTHER_CATEGORY_ID } from '../lib/categories'
import { uid } from '../lib/id'

const KEY = 'categories.v1'

type Listener = (categories: Category[]) => void

/**
 * Persisted dynamic category list. The "Other" category is protected:
 * it is always present and can never be renamed or deleted.
 */
export class CategoryStore {
  private categories: Category[] = []
  private listeners = new Set<Listener>()
  private snapshot: Category[] = []

  constructor() {
    const { data } = readJSON<Category[]>(KEY, [])
    const stored = Array.isArray(data) ? data : []
    // (re)seed defaults that are missing, keep stored custom ones
    const merged = [...DEFAULT_CATEGORIES.filter(d => !stored.some(s => s.id === d.id)), ...stored]
    if (!merged.some(c => c.id === OTHER_CATEGORY_ID)) {
      merged.push(DEFAULT_CATEGORIES[DEFAULT_CATEGORIES.length - 1])
    }
    this.categories = merged
    this.refresh()
  }

  getCategories(): Category[] {
    return this.snapshot
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  private refresh(): void {
    this.snapshot = this.categories
    this.listeners.forEach(l => l(this.snapshot))
  }

  private persist(): void {
    writeJSON(KEY, this.categories)
  }

  add(name: string, color: string): Category {
    const cat: Category = { id: uid(), name: name.trim(), color }
    this.categories = [...this.categories, cat]
    this.persist()
    this.refresh()
    return cat
  }

  rename(id: CategoryId, name: string): void {
    if (id === OTHER_CATEGORY_ID) return
    this.categories = this.categories.map(c => (c.id === id ? { ...c, name: name.trim() } : c))
    this.persist()
    this.refresh()
  }

  recolor(id: CategoryId, color: string): void {
    this.categories = this.categories.map(c => (c.id === id ? { ...c, color } : c))
    this.persist()
    this.refresh()
  }

  /** Removes a category (never "Other"). Returns the removed category for undo. */
  remove(id: CategoryId): Category | null {
    if (id === OTHER_CATEGORY_ID) return null
    const removed = this.categories.find(c => c.id === id) ?? null
    if (!removed) return null
    this.categories = this.categories.filter(c => c.id !== id)
    this.persist()
    this.refresh()
    return removed
  }

  /** Re-inserts a previously removed category (undo). */
  restore(category: Category): void {
    if (this.categories.some(c => c.id === category.id)) return
    this.categories = [...this.categories, category]
    this.persist()
    this.refresh()
  }
}

/** module singleton */
export const categoryStore = new CategoryStore()