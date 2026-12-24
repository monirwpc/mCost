import { useSyncExternalStore } from 'react'
import { expenseStore } from '../store/ExpenseStore'
import type { Expense } from '../types'

export interface UseExpensesResult {
  expenses: Expense[]
  ready: boolean
  recovered: boolean
  add: typeof expenseStore.add
  remove: typeof expenseStore.remove
  restore: typeof expenseStore.restore
  update: typeof expenseStore.update
  clearSample: typeof expenseStore.clearSample
  clearAll: typeof expenseStore.clearAll
}

export function useExpenses(): UseExpensesResult {
  const snapshot = useSyncExternalStore(
    cb => expenseStore.subscribe(cb),
    () => expenseStore.getSnapshot(),
    () => expenseStore.getSnapshot(),
  )

  return {
    expenses: snapshot.expenses,
    ready: snapshot.ready,
    recovered: snapshot.recovered,
    add: expenseStore.add.bind(expenseStore),
    remove: expenseStore.remove.bind(expenseStore),
    restore: expenseStore.restore.bind(expenseStore),
    update: expenseStore.update.bind(expenseStore),
    clearSample: expenseStore.clearSample.bind(expenseStore),
    clearAll: expenseStore.clearAll.bind(expenseStore),
  }
}
