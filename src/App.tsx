import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { MonthKey } from './types'
import { monthKey, monthLabel, shiftMonth, isSameMonth } from './lib/dates'
import { useExpenses } from './hooks/useExpenses'
import { useBudgets } from './hooks/useBudgets'
import { useCategories } from './hooks/useCategories'
import { useTheme } from './hooks/useTheme'
import { useToast } from './hooks/useToast'
import { formatCents } from './lib/money'
import { categoryNameOf, OTHER_CATEGORY_ID } from './lib/categories'
import { AddExpenseBar, type AddExpenseBarHandle } from './components/AddExpenseBar'
import { Ledger } from './components/Ledger'
import { EmptyState } from './components/EmptyState'
import { MonthSummaryPanel } from './components/MonthSummaryPanel'
import { CostMark } from './components/Brand'
import { ThemeToggle } from './components/ThemeToggle'
import { ToastRegion } from './components/Toast'
import { Icon } from './components/Icon'

function App() {
  const { expenses, ready, recovered, add, remove, restore, update, clearSample } = useExpenses()
  const { budget, setBudget, setCategoryCap } = useBudgets()
  const { categories, add: addCategory, rename: renameCategory, recolor: recolorCategory, remove: removeCategory, restore: restoreCategory } = useCategories()
  const { mode, setTheme } = useTheme()
  const { toasts, dismiss, success, error, push } = useToast()

  const [viewMonth, setViewMonth] = useState<MonthKey>(() => monthKey(new Date()))
  const addBarRef = useRef<AddExpenseBarHandle>(null)

  // `/` focuses the add bar
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'SELECT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault()
        addBarRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const handleAdd = useCallback((input: { amountCents: number; categoryId: string; note?: string; date?: string }) => {
    const exp = add(input)
    success(`Added ${categoryNameOf(categories, exp.categoryId)} ${formatCents(exp.amountCents)}`)
  }, [add, success, categories])

  const handleRemove = useCallback((id: string) => {
    const removed = remove(id)
    if (removed) {
      push({
        kind: 'info',
        text: `Removed ${categoryNameOf(categories, removed.categoryId)} ${formatCents(removed.amountCents)}`,
        action: { label: 'Undo', run: () => restore(removed) },
      })
    }
  }, [remove, restore, push, categories])

  const handleCategoryRemove = useCallback((id: string) => {
    const cat = removeCategory(id)
    if (cat) {
      const affected = expenses.filter(e => e.categoryId === id).map(e => e.id)
      for (const eid of affected) update(eid, { categoryId: OTHER_CATEGORY_ID })
      push({
        kind: 'info',
        text: `Deleted ${cat.name} and moved its expenses to Other`,
        action: {
          label: 'Undo',
          run: () => {
            restoreCategory(cat)
            for (const eid of affected) update(eid, { categoryId: id })
          },
        },
      })
    }
  }, [removeCategory, restoreCategory, push, expenses, update])

  const handleError = useCallback((text: string) => error(text), [error])

  const monthExpenses = useMemo(
    () => expenses.filter(e => e.date.slice(0, 7) === viewMonth),
    [expenses, viewMonth],
  )

  const spentByCategory = useMemo(() => {
    const map = new Map<string, number>()
    for (const e of monthExpenses) {
      map.set(e.categoryId, (map.get(e.categoryId) ?? 0) + e.amountCents)
    }
    return Array.from(map.entries()).map(([categoryId, spentCents]) => ({ categoryId, spentCents }))
  }, [monthExpenses])

  const hasSample = monthExpenses.some(e => e.sample)
  const hasAny = expenses.length > 0

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="app">
        <header className="app-header">
          <div className="brand">
            <span className="brand-mark">
              <CostMark />
            </span>
            <span className="brand-text">
              <span className="brand-name">mCost</span>
              <span className="brand-tagline">Know where it goes</span>
            </span>
          </div>
          <div className="header-right">
            <ThemeToggle mode={mode} onChange={setTheme} />
          </div>
        </header>

        <nav className="month-nav" aria-label="Month">
          <button type="button" aria-label="Previous month" onClick={() => setViewMonth(m => shiftMonth(m, -1))}>
            <Icon name="chevron-left" size={18} />
          </button>
          <div className="month-nav-title" aria-live="polite">{monthLabel(viewMonth)}</div>
          <button type="button" aria-label="Next month" onClick={() => setViewMonth(m => shiftMonth(m, 1))}>
            <Icon name="chevron-right" size={18} />
          </button>
          {!isSameMonth(viewMonth) && (
            <button type="button" className="today-btn" onClick={() => setViewMonth(monthKey(new Date()))}>
              Today
            </button>
          )}
        </nav>

        {recovered && (
          <div className="notice notice-warning" role="status">
            Stored data could not be read and was backed up. Starting with an empty ledger.
          </div>
        )}

        {hasSample && (
          <div className="notice">
            Showing sample data. <button type="button" className="btn-ghost" onClick={clearSample}>Remove sample</button>
          </div>
        )}

        <main id="main">
          <AddExpenseBar ref={addBarRef} categories={categories} onAdd={handleAdd} onError={handleError} />

          <div className="app-grid">
            <div className="work-column">
              {!ready ? (
                <div className="loading">Loading your ledger…</div>
              ) : monthExpenses.length === 0 ? (
                <EmptyState hasAnyExpenses={hasAny} onFocusAdd={() => addBarRef.current?.focus()} />
              ) : (
                <Ledger categories={categories} expenses={monthExpenses} onUpdate={update} onRemove={handleRemove} />
              )}
            </div>
            <MonthSummaryPanel
              categories={categories}
              month={viewMonth}
              spentByCategory={spentByCategory}
              budget={budget}
              onSetBudget={setBudget}
              onSetCategoryCap={setCategoryCap}
              onAddCategory={addCategory}
              onRenameCategory={renameCategory}
              onRecolorCategory={recolorCategory}
              onRemoveCategory={handleCategoryRemove}
            />
          </div>
        </main>

        <footer className="app-footer">
          <span>mCost · Know where it goes</span>
          <span className="num">Data stays in this browser</span>
        </footer>
      </div>
      <ToastRegion toasts={toasts} onDismiss={dismiss} />
    </>
  )
}

export default App
