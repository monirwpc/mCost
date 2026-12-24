import { useSyncExternalStore } from 'react'
import { budgetStore } from '../store/BudgetStore'
import type { CategoryId, MonthlyBudget, MonthKey } from '../types'

export interface UseBudgetsResult {
  budget: MonthlyBudget | null
  setBudget: (month: MonthKey, amountCents: number | null) => void
  setCategoryCap: (month: MonthKey, categoryId: CategoryId, capCents: number | null) => void
  clear: (month: MonthKey) => void
}

export function useBudgets(): UseBudgetsResult {
  const budget = useSyncExternalStore(
    cb => budgetStore.subscribe(cb),
    () => budgetStore.get(),
    () => budgetStore.get(),
  )

  return {
    budget,
    setBudget: budgetStore.setBudget.bind(budgetStore),
    setCategoryCap: budgetStore.setCategoryCap.bind(budgetStore),
    clear: budgetStore.clear.bind(budgetStore),
  }
}
