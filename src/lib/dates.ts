import type { MonthKey } from '../types'

/** "2026-12-24" -> local Date at midnight */
export function parseISODate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, (m || 1) - 1, d || 1)
}

export function toISODate(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function todayISO(): string {
  return toISODate(new Date())
}

export function monthKey(d: Date): MonthKey {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

export function monthKeyFromISO(iso: string): MonthKey {
  return iso.slice(0, 7)
}

export function parseMonthKey(key: MonthKey): { year: number; month: number } {
  const [y, m] = key.split('-').map(Number)
  return { year: y, month: m }
}

export function monthLabel(key: MonthKey): string {
  const { year, month } = parseMonthKey(key)
  return new Intl.DateTimeFormat(undefined, {
    month: 'long',
    year: 'numeric',
  }).format(new Date(year, month - 1, 1))
}

export function shiftMonth(key: MonthKey, delta: number): MonthKey {
  const { year, month } = parseMonthKey(key)
  const d = new Date(year, month - 1 + delta, 1)
  return monthKey(d)
}

export function isSameMonth(key: MonthKey): boolean {
  return key === monthKey(new Date())
}

export function dayLabel(iso: string): string {
  const d = parseISODate(iso)
  const today = toISODate(new Date())
  const yesterday = toISODate(new Date(Date.now() - 86_400_000))
  if (iso === today) return 'Today'
  if (iso === yesterday) return 'Yesterday'
  return new Intl.DateTimeFormat(undefined, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(d)
}

export function shortDayLabel(iso: string): string {
  const d = parseISODate(iso)
  return new Intl.DateTimeFormat(undefined, {
    weekday: 'short',
    day: 'numeric',
  }).format(d)
}

/** expenses in a month, sorted newest first */
export function expensesInMonth<T extends { date: string }>(
  expenses: T[],
  key: MonthKey,
): T[] {
  return expenses
    .filter(e => monthKeyFromISO(e.date) === key)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
}

/** group expenses by ISO date, preserving newest-first order, dates newest first */
export function groupByDay<T extends { date: string }>(expenses: T[]): [string, T[]][] {
  const map = new Map<string, T[]>()
  for (const e of expenses) {
    const list = map.get(e.date)
    if (list) list.push(e)
    else map.set(e.date, [e])
  }
  return Array.from(map.entries()).sort((a, b) => (a[0] < b[0] ? 1 : -1))
}
