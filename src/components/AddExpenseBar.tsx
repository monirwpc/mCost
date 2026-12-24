import { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type { Category } from '../types'
import { DEFAULT_CATEGORY_ID } from '../lib/categories'
import { parseAmountToCents } from '../lib/money'
import { todayISO } from '../lib/dates'
import { Icon } from './Icon'
import type { NewExpenseInput } from '../store/ExpenseStore'

export interface AddExpenseBarHandle {
  focus: () => void
}

interface Props {
  categories: Category[]
  onAdd: (input: NewExpenseInput) => void
  onError: (text: string) => void
}

/**
 * The add bar is the primary task: always visible, keyboard-first.
 * Enter submits; after a successful add the amount clears and stays focused
 * so the user can log the next expense without reaching for the mouse.
 */
export const AddExpenseBar = forwardRef<AddExpenseBarHandle, Props>(function AddExpenseBar(
  { categories, onAdd, onError },
  ref,
) {
  const [amount, setAmount] = useState('')
  const [categoryId, setCategoryId] = useState(DEFAULT_CATEGORY_ID)
  const [note, setNote] = useState('')
  const [date, setDate] = useState(todayISO())
  const amountRef = useRef<HTMLInputElement>(null)

  useImperativeHandle(ref, () => ({
    focus: () => amountRef.current?.focus(),
  }))

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const cents = parseAmountToCents(amount)
    if (cents === null || cents <= 0) {
      onError('Enter an amount greater than zero.')
      amountRef.current?.focus()
      return
    }
    onAdd({ amountCents: cents, categoryId, note, date })
    setAmount('')
    setNote('')
    setDate(todayISO())
    amountRef.current?.focus()
  }

  return (
    <form className="add-bar" onSubmit={submit}>
      <label className="sr-only" htmlFor="add-amount">Amount</label>
      <input
        id="add-amount"
        ref={amountRef}
        className="add-amount"
        type="text"
        inputMode="decimal"
        placeholder="0.00"
        aria-label="Amount"
        value={amount}
        onChange={e => setAmount(e.target.value)}
      />
      <label className="sr-only" htmlFor="add-category">Category</label>
      <select
        id="add-category"
        className="add-category"
        aria-label="Category"
        value={categoryId}
        onChange={e => setCategoryId(e.target.value)}
      >
        {categories.map(c => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>
      <label className="sr-only" htmlFor="add-note">Note</label>
      <input
        id="add-note"
        className="add-note"
        type="text"
        placeholder="Note (optional)"
        aria-label="Note, optional"
        value={note}
        onChange={e => setNote(e.target.value)}
      />
      <label className="sr-only" htmlFor="add-date">Date</label>
      <input
        id="add-date"
        className="add-date"
        type="date"
        aria-label="Date"
        value={date}
        onChange={e => setDate(e.target.value)}
      />
      <div className="add-actions">
        <span className="add-hint">Enter to add</span>
        <button type="submit" className="btn-primary" disabled={!amount.trim()}>
          <Icon name="plus" size={16} />
          Add expense
        </button>
      </div>
    </form>
  )
})