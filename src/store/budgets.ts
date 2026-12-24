import type { CategoryId, MonthlyBudget, MonthKey } from '../types'

export type BudgetStatus = 'ok' | 'warning' | 'over' | 'none'

export interface CategorySpend {
  categoryId: CategoryId
  spentCents: number
}

export interface BudgetView {
  month: MonthKey
  budgetCents: number | null
  spentCents: number
  remainingCents: number
  /** 0..1; 0 when no budget */
  progress: number
  status: BudgetStatus
  /** category-level spend vs caps */
  categoryOver: CategoryId[]
}

export interface CategoryBudgetView {
  categoryId: CategoryId
  capCents: number | null
  spentCents: number
  status: BudgetStatus
}

const WARN_RATIO = 0.8

export function computeBudget(
  month: MonthKey,
  budget: MonthlyBudget | null,
  spentByCategory: CategorySpend[],
): BudgetView {
  const budgetCents = budget?.amountCents ?? null
  const spentCents = spentByCategory.reduce((sum, c) => sum + c.spentCents, 0)

  if (budgetCents === null || budgetCents <= 0) {
    return {
      month,
      budgetCents: null,
      spentCents,
      remainingCents: 0,
      progress: 0,
      status: 'none',
      categoryOver: [],
    }
  }

  const remainingCents = budgetCents - spentCents
  const ratio = spentCents / budgetCents
  const status: BudgetStatus = remainingCents < 0 ? 'over' : ratio >= WARN_RATIO ? 'warning' : 'ok'
  const categoryOver = spentByCategory
    .filter(s => {
      const cap = budget?.categoryCaps[s.categoryId]
      return cap != null && cap > 0 && s.spentCents > cap
    })
    .map(s => s.categoryId)

  return {
    month,
    budgetCents,
    spentCents,
    remainingCents,
    progress: Math.min(1, ratio),
    status,
    categoryOver,
  }
}

export function categoryBudgetView(
  budget: MonthlyBudget | null,
  categoryId: CategoryId,
  spentCents: number,
): CategoryBudgetView {
  const capCents = budget?.categoryCaps[categoryId] ?? null
  let status: BudgetStatus = 'none'
  if (capCents != null && capCents > 0) {
    status = spentCents > capCents ? 'over' : spentCents / capCents >= WARN_RATIO ? 'warning' : 'ok'
  }
  return { categoryId, capCents, spentCents, status }
}
