import { describe, expect, it } from 'vitest'
import { computeBudget, categoryBudgetView } from '../store/budgets'
import type { MonthlyBudget } from '../types'

const budget: MonthlyBudget = {
  month: '2026-12',
  amountCents: 100000,
  categoryCaps: { food: 30000 },
}

describe('computeBudget', () => {
  it('no budget -> status none', () => {
    const v = computeBudget('2026-12', null, [])
    expect(v.status).toBe('none')
    expect(v.budgetCents).toBeNull()
  })

  it('under budget -> ok', () => {
    const v = computeBudget('2026-12', budget, [{ categoryId: 'food', spentCents: 10000 }])
    expect(v.status).toBe('ok')
    expect(v.remainingCents).toBe(90000)
  })

  it('near limit -> warning', () => {
    const v = computeBudget('2026-12', budget, [{ categoryId: 'food', spentCents: 82000 }])
    expect(v.status).toBe('warning')
  })

  it('over budget -> over with negative remaining', () => {
    const v = computeBudget('2026-12', budget, [{ categoryId: 'food', spentCents: 120000 }])
    expect(v.status).toBe('over')
    expect(v.remainingCents).toBe(-20000)
    expect(v.progress).toBe(1)
  })

  it('flags categories over their cap', () => {
    const v = computeBudget('2026-12', budget, [{ categoryId: 'food', spentCents: 35000 }])
    expect(v.categoryOver).toContain('food')
  })
})

describe('categoryBudgetView', () => {
  it('no cap -> none', () => {
    expect(categoryBudgetView(budget, 'transport', 5000).status).toBe('none')
  })

  it('over cap -> over', () => {
    expect(categoryBudgetView(budget, 'food', 31000).status).toBe('over')
  })

  it('near cap -> warning', () => {
    expect(categoryBudgetView(budget, 'food', 25000).status).toBe('warning')
  })
})
