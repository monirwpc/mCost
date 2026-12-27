import { useState } from 'react'
import type { ChangeEvent, KeyboardEvent } from 'react'
import type { Category, CategoryId, MonthlyBudget, MonthKey } from '../types'
import { parseAmountToCents } from '../lib/money'

interface Props {
  categories: Category[]
  month: MonthKey
  budget: MonthlyBudget | null
  onSetBudget: (month: MonthKey, amountCents: number | null) => void
  onSetCategoryCap: (month: MonthKey, categoryId: CategoryId, capCents: number | null) => void
}

const toDisplay = (cents: number | null | undefined): string =>
  cents ? String(cents / 100) : ''

export function BudgetEditor({ categories, month, budget, onSetBudget, onSetCategoryCap }: Props) {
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
        {categories.map(c => (
          <CategoryCapRow
            key={c.id}
            name={c.name}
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
  name,
  month,
  categoryId,
  capCents,
  onSetCategoryCap,
}: {
  name: string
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

  return (
    <div className="field-row cap-row">
      <label htmlFor={`cap-${categoryId}`}>{name}</label>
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