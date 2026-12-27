import { beforeEach, describe, expect, it } from 'vitest'
import { CategoryStore } from '../store/CategoryStore'
import { OTHER_CATEGORY_ID } from '../lib/categories'

describe('CategoryStore', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('seeds defaults and always includes Other', () => {
    const store = new CategoryStore()
    const cats = store.getCategories()
    expect(cats.length).toBeGreaterThan(5)
    expect(cats.some(c => c.id === OTHER_CATEGORY_ID)).toBe(true)
  })

  it('adds, renames, recolors', () => {
    const store = new CategoryStore()
    const cat = store.add('Gifts', 'oklch(0.5 0.1 300)')
    expect(store.getCategories().some(c => c.id === cat.id && c.name === 'Gifts')).toBe(true)

    store.rename(cat.id, 'Presents')
    expect(store.getCategories().find(c => c.id === cat.id)?.name).toBe('Presents')

    store.recolor(cat.id, 'oklch(0.6 0.1 100)')
    expect(store.getCategories().find(c => c.id === cat.id)?.color).toBe('oklch(0.6 0.1 100)')
  })

  it('protects Other from rename and delete', () => {
    const store = new CategoryStore()
    store.rename(OTHER_CATEGORY_ID, 'Hacked')
    expect(store.getCategories().find(c => c.id === OTHER_CATEGORY_ID)?.name).toBe('Other')
    expect(store.remove(OTHER_CATEGORY_ID)).toBeNull()
  })

  it('removes and restores a category', () => {
    const store = new CategoryStore()
    const cat = store.add('Travel', 'oklch(0.5 0.1 200)')
    const removed = store.remove(cat.id)
    expect(removed?.id).toBe(cat.id)
    expect(store.getCategories().some(c => c.id === cat.id)).toBe(false)

    store.restore(removed!)
    expect(store.getCategories().some(c => c.id === cat.id)).toBe(true)
  })

  it('persists across instances', () => {
    const a = new CategoryStore()
    const cat = a.add('Pets', 'oklch(0.55 0.12 30)')
    const b = new CategoryStore()
    expect(b.getCategories().some(c => c.id === cat.id && c.name === 'Pets')).toBe(true)
  })
})