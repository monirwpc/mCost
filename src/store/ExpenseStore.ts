import type { Expense, ExpenseSnapshot } from '../types'
import { uid } from '../lib/id'
import { todayISO } from '../lib/dates'
import { readJSON, writeJSON, removeKey } from './storage'
import { buildSampleExpenses } from './seed'

const KEY = 'expenses.v1'
const SEEDED_KEY = 'seeded.v1'

export interface NewExpenseInput {
  amountCents: number
  categoryId: string
  note?: string
  date?: string
}

type Listener = (snapshot: ExpenseSnapshot) => void

/**
 * In-memory authoritative expense list, persisted to localStorage.
 * Mutations are pure: they produce a new array; listeners get a snapshot.
 */
export class ExpenseStore {
  private expenses: Expense[] = []
  private ready = false
  private recovered = false
  private listeners = new Set<Listener>()
  /** Cached snapshot — stable identity between mutations (required by useSyncExternalStore). */
  private snapshot: ExpenseSnapshot = { expenses: [], ready: false, recovered: false }

  constructor() {
    this.load()
  }

  private load(): void {
    const { data, recovered } = readJSON<Expense[]>(KEY, [])
    this.expenses = Array.isArray(data) ? data : []
    this.recovered = recovered
    if (!localStorage.getItem(`${'mcost'}.${SEEDED_KEY}`) && !recovered) {
      const sample = buildSampleExpenses()
      this.expenses = [...sample, ...this.expenses]
      writeJSON(SEEDED_KEY, true)
      // persist merged sample state only if we had no stored expenses
      if (!Array.isArray(data) || data.length === 0) this.persist()
    }
    this.ready = true
    this.refresh()
  }

  /** Rebuild the cached snapshot object (new identity only when state changed). */
  private refresh(): void {
    this.snapshot = {
      expenses: this.expenses,
      ready: this.ready,
      recovered: this.recovered,
    }
  }

  getSnapshot(): ExpenseSnapshot {
    return this.snapshot
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  private emit(): void {
    this.refresh()
    const snapshot = this.snapshot
    this.listeners.forEach(l => l(snapshot))
  }

  private persist(): void {
    writeJSON(KEY, this.expenses)
  }

  add(input: NewExpenseInput): Expense {
    const now = Date.now()
    const expense: Expense = {
      id: uid(),
      amountCents: input.amountCents,
      categoryId: input.categoryId,
      note: input.note?.trim() ?? '',
      date: input.date ?? todayISO(),
      createdAt: now,
      updatedAt: now,
    }
    this.expenses = [expense, ...this.expenses]
    this.persist()
    this.emit()
    return expense
  }

  remove(id: string): Expense | null {
    const removed = this.expenses.find(e => e.id === id) ?? null
    if (!removed) return null
    this.expenses = this.expenses.filter(e => e.id !== id)
    this.persist()
    this.emit()
    return removed
  }

  restore(expense: Expense): void {
    this.expenses = [expense, ...this.expenses]
    this.persist()
    this.emit()
  }

  update(id: string, patch: Partial<Pick<Expense, 'amountCents' | 'categoryId' | 'note' | 'date'>>): Expense | null {
    let updated: Expense | null = null
    this.expenses = this.expenses.map(e => {
      if (e.id !== id) return e
      updated = { ...e, ...patch, updatedAt: Date.now() }
      return updated
    })
    if (updated) {
      this.persist()
      this.emit()
    }
    return updated
  }

  clearSample(): void {
    this.expenses = this.expenses.filter(e => !e.sample)
    this.persist()
    this.emit()
  }

  clearAll(): void {
    this.expenses = []
    removeKey(KEY)
    this.persist()
    this.emit()
  }
}

/** module singleton; the app has one store */
export const expenseStore = new ExpenseStore()
