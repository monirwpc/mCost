import { describe, expect, it } from 'vitest'
import {
  monthKey,
  monthKeyFromISO,
  shiftMonth,
  toISODate,
  todayISO,
  groupByDay,
  expensesInMonth,
} from '../lib/dates'

describe('dates', () => {
  it('monthKey formats YYYY-MM', () => {
    expect(monthKey(new Date(2026, 11, 24))).toBe('2026-12')
  })

  it('monthKeyFromISO slices', () => {
    expect(monthKeyFromISO('2026-12-24')).toBe('2026-12')
  })

  it('toISODate pads', () => {
    expect(toISODate(new Date(2026, 0, 5))).toBe('2026-01-05')
  })

  it('todayISO is a valid ISO date', () => {
    expect(todayISO()).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })

  it('shiftMonth crosses years', () => {
    expect(shiftMonth('2026-01', -1)).toBe('2025-12')
    expect(shiftMonth('2026-12', 1)).toBe('2027-01')
  })

  it('groups by day, newest first', () => {
    const expenses = [
      { date: '2026-12-24', id: 'a' },
      { date: '2026-12-23', id: 'b' },
      { date: '2026-12-24', id: 'c' },
    ]
    const groups = groupByDay(expenses)
    expect(groups.map(g => g[0])).toEqual(['2026-12-24', '2026-12-23'])
    // within a day, insertion order is preserved
    expect(groups[0][1].map(e => e.id)).toEqual(['a', 'c'])
  })

  it('expensesInMonth filters and sorts', () => {
    const expenses = [
      { date: '2026-12-24', id: 'a' },
      { date: '2026-11-30', id: 'b' },
      { date: '2026-12-01', id: 'c' },
    ]
    const inMonth = expensesInMonth(expenses, '2026-12')
    expect(inMonth.map(e => e.id)).toEqual(['a', 'c'])
  })
})
