import type { CategoryId, MonthlyBudget, MonthKey } from '../types'
import { readJSON, writeJSON, removeKey } from './storage'

const KEY = 'budgets.v1'

type Listener = (budget: MonthlyBudget | null) => void

/** Per-month budget store: one optional monthly cap + optional per-category caps. */
export class BudgetStore {
  private budget: MonthlyBudget | null = null
  private listeners = new Set<Listener>()

  constructor() {
    const { data } = readJSON<MonthlyBudget | null>(KEY, null)
    this.budget = data
  }

  get(): MonthlyBudget | null {
    return this.budget
  }

  getForMonth(month: MonthKey): MonthlyBudget | null {
    if (!this.budget) return null
    if (this.budget.month === month) return this.budget
    return null
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  private emit(): void {
    const b = this.budget
    this.listeners.forEach(l => l(b))
  }

  private persist(): void {
    if (this.budget) writeJSON(KEY, this.budget)
    else removeKey(KEY)
  }

  setBudget(month: MonthKey, amountCents: number | null): void {
    if (amountCents !== null && amountCents <= 0) amountCents = null
    this.budget = {
      month,
      amountCents,
      categoryCaps: this.budget?.month === month ? this.budget.categoryCaps : {},
    }
    this.persist()
    this.emit()
  }

  setCategoryCap(month: MonthKey, categoryId: CategoryId, capCents: number | null): void {
    const current = this.budget?.month === month ? this.budget : { month, amountCents: null, categoryCaps: {} }
    const caps = { ...current.categoryCaps }
    if (capCents !== null && capCents > 0) caps[categoryId] = capCents
    else delete caps[categoryId]
    this.budget = { ...current, categoryCaps: caps }
    this.persist()
    this.emit()
  }

  clear(month: MonthKey): void {
    if (this.budget?.month === month) {
      this.budget = null
      this.persist()
      this.emit()
    }
  }
}

/** module singleton */
export const budgetStore = new BudgetStore()
