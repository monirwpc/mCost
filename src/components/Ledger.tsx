import type { Category, Expense } from '../types'
import { groupByDay } from '../lib/dates'
import { formatCents } from '../lib/money'
import { dayLabel } from '../lib/dates'
import { ExpenseRow } from './ExpenseRow'

interface Props {
  categories: Category[]
  expenses: Expense[]
  onUpdate: (id: string, patch: Partial<Pick<Expense, 'amountCents' | 'categoryId' | 'note' | 'date'>>) => void
  onRemove: (id: string) => void
}

export function Ledger({ categories, expenses, onUpdate, onRemove }: Props) {
  const groups = groupByDay(expenses)

  if (groups.length === 0) return null

  return (
    <section className="ledger" aria-label="Expense ledger">
      {groups.map(([date, items]) => {
        const total = items.reduce((s, e) => s + e.amountCents, 0)
        return (
          <div key={date} className="day-group">
            <div className="day-header">
              <span>{dayLabel(date)}</span>
              <span className="day-total">{formatCents(total)}</span>
            </div>
            <ul className="day-list">
              {items.map(e => (
                <ExpenseRow key={e.id} categories={categories} expense={e} onUpdate={onUpdate} onRemove={onRemove} />
              ))}
            </ul>
          </div>
        )
      })}
    </section>
  )
}
