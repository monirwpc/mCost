import { useState } from 'react'
import type { ChangeEvent, KeyboardEvent } from 'react'
import type { CategoryId, MonthlyBudget, MonthKey } from '../types'
import { CATEGORIES } from '../lib/categories'
import { parseAmountToCents } from '../lib/money'

interface Props {
  month: MonthKey
  budget: MonthlyBudget | null
  onSetBudget: (month: MonthKey, amountCents: number | null) => void
  onSetCategoryCap: (month: MonthKey, categoryId: CategoryId, capCents: number | null) => void
}

const toDisplay = (cents: number | null | undefined): string =>
  cents ? String(cents / 100) : ''

export function BudgetEditor({ month, budget, onSetBudget, onSetCategoryCap }: Props) {
  const current = budget?.month === month ? budget : null
  const external = current?.amountCents ?? null

  // Local input state, reset when the external value changes (adjust during render).
  const [monthly, setMonthly] = useState(toDisplay(external))
  const [prevExternal, setPrevExternal] = useState(external)
  if (external !== prevExternal) {
    setPrevExternal(external)
    setMonthly(toDisplay(external))
  }

  const commitMonthly = () => {
    const cents = parseAmountToCents(monthly)
    onSetBudget(month, cents)
  }

  return (
    <div className="budget-editor">
      <div className="field-row">
        <label htmlFor="monthly-budget">Monthly budget</label>
        <input
          id="monthly-budget"
          type="text"
          inputMode="decimal"
          placeholder="No limit"
          value={monthly}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setMonthly(e.target.value)}
          onBlur={commitMonthly}
          onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
            if (e.key === 'Enter') commitMonthly()
          }}
        />
      </div>

      <details className="category-caps">
        <summary>Category limits</summary>
        {CATEGORIES.map(c => (
          <CategoryCapRow
            key={c.id}
            month={month}
            categoryId={c.id}
            capCents={current?.categoryCaps[c.id] ?? null}
            onSetCategoryCap={onSetCategoryCap}
          />
        ))}
      </details>

      {current && (
        <button
          type="button"
          className="btn-danger-ghost"
          onClick={() => {
            onSetBudget(month, null)
          }}
        >
          Remove budget
        </button>
      )}
    </div>
  )
}

function CategoryCapRow({
  month,
  categoryId,
  capCents,
  onSetCategoryCap,
}: {
  month: MonthKey
  categoryId: CategoryId
  capCents: number | null
  onSetCategoryCap: Props['onSetCategoryCap']
}) {
  const [value, setValue] = useState(toDisplay(capCents))
  const [prevCap, setPrevCap] = useState(capCents)
  if (capCents !== prevCap) {
    setPrevCap(capCents)
    setValue(toDisplay(capCents))
  }

  const commit = () => {
    const cents = parseAmountToCents(value)
    onSetCategoryCap(month, categoryId, cents)
  }

  const cat = CATEGORIES.find(c => c.id === categoryId)!
  return (
    <div className="field-row cap-row">
      <label htmlFor={`cap-${categoryId}`}>{cat.name}</label>
      <input
        id={`cap-${categoryId}`}
        type="text"
        inputMode="decimal"
        placeholder="No limit"
        value={value}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setValue(e.target.value)}
        onBlur={commit}
        onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
          if (e.key === 'Enter') commit()
        }}
      />
    </div>
  )
}