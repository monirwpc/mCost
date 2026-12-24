import { useState } from 'react'
import type { Category, Expense } from '../types'
import { formatCents, parseAmountToCents } from '../lib/money'
import { findCategory } from '../lib/categories'
import { Icon } from './Icon'

interface Props {
  categories: Category[]
  expense: Expense
  onUpdate: (id: string, patch: Partial<Pick<Expense, 'amountCents' | 'categoryId' | 'note' | 'date'>>) => void
  onRemove: (id: string) => void
}

export function ExpenseRow({ categories, expense, onUpdate, onRemove }: Props) {
  const cat = findCategory(categories, expense.categoryId)
  const catName = cat?.name ?? 'Unknown'
  const [editing, setEditing] = useState(false)
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')

  const startEdit = () => {
    setAmount(formatCents(expense.amountCents).replace(/[^0-9.,]/g, ''))
    setNote(expense.note)
    setEditing(true)
  }

  const saveEdit = () => {
    const cents = parseAmountToCents(amount)
    if (cents !== null && cents > 0) {
      onUpdate(expense.id, { amountCents: cents, note })
    }
    setEditing(false)
  }

  return (
    <li className="expense-row">
      <span
        className="cat-dot"
        style={{ background: cat?.color ?? 'oklch(0.5 0.02 250)' }}
        aria-hidden="true"
      />
      <div className="expense-main">
        {editing ? (
          <div className="row-edit">
            <input
              className="edit-amount"
              type="text"
              inputMode="decimal"
              aria-label="Edit amount"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') saveEdit()
                if (e.key === 'Escape') setEditing(false)
              }}
              autoFocus
            />
            <input
              className="edit-note"
              type="text"
              aria-label="Edit note"
              value={note}
              onChange={e => setNote(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') saveEdit()
                if (e.key === 'Escape') setEditing(false)
              }}
            />
          </div>
        ) : (
          <>
            <div className="expense-name">
              <span>{catName}</span>
              {expense.sample && <span className="sample-tag">Sample</span>}
            </div>
            {expense.note && <div className="expense-note">{expense.note}</div>}
          </>
        )}
      </div>
      {!editing && <span className="expense-amount">{formatCents(expense.amountCents)}</span>}
      {!editing && (
        <div className="row-actions">
          <button
            type="button"
            className="icon-btn"
            aria-label={`Edit ${catName} ${formatCents(expense.amountCents)}`}
            onClick={startEdit}
          >
            <Icon name="pencil" size={15} />
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label={`Delete ${catName} ${formatCents(expense.amountCents)}`}
            onClick={() => onRemove(expense.id)}
          >
            <Icon name="trash" size={15} />
          </button>
        </div>
      )}
      {editing && (
        <button type="button" className="btn-ghost" onClick={saveEdit}>
          Save
        </button>
      )}
    </li>
  )
}