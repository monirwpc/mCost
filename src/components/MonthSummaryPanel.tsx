import type { Category, CategoryId, MonthlyBudget, MonthKey } from '../types'
import { formatCents } from '../lib/money'
import { computeBudget } from '../store/budgets'
import { CategoryBreakdown } from './CategoryBreakdown'
import { BudgetEditor } from './BudgetEditor'
import { CategoryManager } from './CategoryManager'
import { Icon } from './Icon'

interface Props {
  categories: Category[]
  month: MonthKey
  spentByCategory: Array<{ categoryId: CategoryId; spentCents: number }>
  budget: MonthlyBudget | null
  onSetBudget: (month: MonthKey, amountCents: number | null) => void
  onSetCategoryCap: (month: MonthKey, categoryId: CategoryId, capCents: number | null) => void
  onAddCategory: (name: string, color: string) => void
  onRenameCategory: (id: CategoryId, name: string) => void
  onRecolorCategory: (id: CategoryId, color: string) => void
  onRemoveCategory: (id: CategoryId) => void
}

export function MonthSummaryPanel({
  categories,
  month,
  spentByCategory,
  budget,
  onSetBudget,
  onSetCategoryCap,
  onAddCategory,
  onRenameCategory,
  onRecolorCategory,
  onRemoveCategory,
}: Props) {
  const view = computeBudget(month, budget, spentByCategory)

  return (
    <aside className="summary-panel" aria-label={`${month} summary`}>
      <div className="summary-title">This month</div>

      <div className="summary-total num">{formatCents(view.spentCents)}</div>
      <div className="summary-sub">
        {view.budgetCents !== null ? `of ${formatCents(view.budgetCents)} budget` : 'spent so far'}
      </div>

      {view.budgetCents !== null && (
        <div className={`budget-block status-${view.status}`}>
          <div className="budget-row">
            <span className="budget-label">Budget used</span>
            <span className="budget-value">
              {Math.round(view.progress * 100)}%
            </span>
          </div>
          <div
            className="progress-track"
            role="img"
            aria-label={`${Math.round(view.progress * 100)} percent of budget used`}
          >
            <div
              className="progress-fill"
              style={{ width: `${view.progress * 100}%` }}
            />
          </div>
          <div className="budget-status-line">
            <Icon
              name={view.status === 'over' ? 'alert' : 'check'}
              size={14}
            />
            {view.status === 'over' ? (
              <span>Over by {formatCents(-view.remainingCents)}</span>
            ) : (
              <span>{formatCents(view.remainingCents)} left</span>
            )}
          </div>
        </div>
      )}

      <div className="breakdown">
        <div className="breakdown-title">Where it went</div>
        <CategoryBreakdown categories={categories} spentByCategory={spentByCategory} />
      </div>

      <BudgetEditor
        categories={categories}
        month={month}
        budget={budget}
        onSetBudget={onSetBudget}
        onSetCategoryCap={onSetCategoryCap}
      />

      <CategoryManager
        categories={categories}
        onAdd={onAddCategory}
        onRename={onRenameCategory}
        onRecolor={onRecolorCategory}
        onRemove={onRemoveCategory}
      />
    </aside>
  )
}
