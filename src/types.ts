export type CategoryId = string

export interface Category {
  id: CategoryId
  name: string
  /** small solid dot color, used sparingly as category marker */
  color: string
  /** default cap for new budgets */
  suggestedCap?: number
}

export interface Expense {
  id: string
  amountCents: number
  categoryId: CategoryId
  note: string
  /** ISO date, e.g. "2026-12-24" */
  date: string
  /** epoch ms */
  createdAt: number
  updatedAt: number
  /** true when this row came from the first-run sample data */
  sample?: boolean
}

export type MonthKey = string // "2026-12"

export interface MonthlyBudget {
  /** month key */
  month: string
  amountCents: number | null
  categoryCaps: Record<CategoryId, number>
}

export type ThemeMode = 'light' | 'dark' | 'system'

export interface ExpenseSnapshot {
  expenses: Expense[]
  /** true once storage has been read */
  ready: boolean
  /** true when storage failed and we fell back to empty + backed up the payload */
  recovered: boolean
}

export interface ToastMessage {
  id: string
  kind: 'success' | 'error' | 'info'
  text: string
  action?: { label: string; run: () => void }
}
