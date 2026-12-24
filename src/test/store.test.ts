import { beforeEach, describe, expect, it } from 'vitest'
import { ExpenseStore } from '../store/ExpenseStore'
import { readJSON, writeJSON } from '../store/storage'

// The module singleton was constructed at import; tests use fresh instances.
function freshStore(): ExpenseStore {
  return new ExpenseStore()
}

describe('ExpenseStore', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('adds, removes, restores', () => {
    const store = freshStore()
    store.clearAll()
    const e = store.add({ amountCents: 1250, categoryId: 'food', note: 'Lunch' })
    expect(store.getSnapshot().expenses).toHaveLength(1)

    const removed = store.remove(e.id)
    expect(removed?.id).toBe(e.id)
    expect(store.getSnapshot().expenses).toHaveLength(0)

    store.restore(removed!)
    expect(store.getSnapshot().expenses).toHaveLength(1)
  })

  it('updates fields', () => {
    const store = freshStore()
    store.clearAll()
    const e = store.add({ amountCents: 1000, categoryId: 'food' })
    const updated = store.update(e.id, { amountCents: 2000, note: 'Edited' })
    expect(updated?.amountCents).toBe(2000)
    expect(updated?.note).toBe('Edited')
  })

  it('persists across instances', () => {
    const a = freshStore()
    a.clearAll()
    a.add({ amountCents: 500, categoryId: 'transport' })

    const b = freshStore()
    const expenses = b.getSnapshot().expenses
    expect(expenses.some(e => e.amountCents === 500 && e.categoryId === 'transport')).toBe(true)
  })

  it('notifies subscribers', () => {
    const store = freshStore()
    store.clearAll()
    let calls = 0
    const unsub = store.subscribe(() => { calls++ })
    store.add({ amountCents: 100, categoryId: 'food' })
    expect(calls).toBeGreaterThan(0)
    unsub()
  })

  it('keeps snapshot identity stable between mutations', () => {
    const store = freshStore()
    store.clearAll()
    const s1 = store.getSnapshot()
    expect(store.getSnapshot()).toBe(s1)
    store.add({ amountCents: 100, categoryId: 'food' })
    const s2 = store.getSnapshot()
    expect(s2).not.toBe(s1)
    expect(s2.expenses).toHaveLength(1)
  })

  it('recovers from corrupt payload, backing it up', () => {
    localStorage.setItem('mcost.expenses.v1', '{not json')
    const store = freshStore()
    const snap = store.getSnapshot()
    expect(snap.recovered).toBe(true)
    expect(snap.expenses).toHaveLength(0)
    expect(localStorage.getItem('mcost.expenses.v1.corrupt')).toBe('{not json')
  })
})

describe('storage helpers', () => {
  it('readJSON round-trips', () => {
    writeJSON('test.key', { a: 1 })
    const { data, recovered } = readJSON('test.key', { a: 0 })
    expect(data).toEqual({ a: 1 })
    expect(recovered).toBe(false)
  })

  it('readJSON falls back on parse error', () => {
    localStorage.setItem('mcost.test.key', 'nope')
    const { data, recovered } = readJSON('test.key', { a: 0 })
    expect(data).toEqual({ a: 0 })
    expect(recovered).toBe(true)
    expect(localStorage.getItem('mcost.test.key.corrupt')).toBe('nope')
  })
})
