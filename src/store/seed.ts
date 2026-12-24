import type { Expense } from '../types'
import { uid } from '../lib/id'
import { toISODate } from '../lib/dates'

/** Sample expenses for the current month, clearly marked so the UI can offer one-click removal. */
export function buildSampleExpenses(now: Date = new Date()): Expense[] {
  const d = (offset: number): string => {
    const dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() - offset)
    return toISODate(dt)
  }
  const t = (offset: number): number => now.getTime() - offset * 86_400_000

  const rows: Array<[number, number, string, string]> = [
    // [daysAgo, amountCents, categoryId, note]
    [0, 1850, 'food', 'Lunch at the office canteen'],
    [0, 12000, 'transport', 'Fuel refill'],
    [1, 45000, 'shopping', 'New shirt and trousers'],
    [1, 2500, 'food', 'Tea and snacks'],
    [2, 32000, 'bills', 'Monthly phone bill'],
    [3, 6000, 'health', 'Pharmacy'],
    [4, 150000, 'housing', 'Room rent'],
    [5, 8500, 'transport', 'Rickshaw and bus fares'],
    [6, 18000, 'entertainment', 'Cinema with friends'],
  ]

  return rows.map(([daysAgo, amountCents, categoryId, note]) => ({
    id: uid(),
    amountCents,
    categoryId,
    note,
    date: d(daysAgo),
    createdAt: t(daysAgo),
    updatedAt: t(daysAgo),
    sample: true,
  }))
}
