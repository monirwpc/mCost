import type { Category, CategoryId } from '../types'
import { formatCents } from '../lib/money'
import { findCategory } from '../lib/categories'

interface Props {
  categories: Category[]
  spentByCategory: Array<{ categoryId: CategoryId; spentCents: number }>
}

/** Ranked category bars. One emphasized series; text values for a11y. */
export function CategoryBreakdown({ categories, spentByCategory }: Props) {
  const sorted = [...spentByCategory].sort((a, b) => b.spentCents - a.spentCents)
  const max = sorted.length > 0 ? sorted[0].spentCents : 0

  if (sorted.length === 0) {
    return <div className="breakdown-empty">No spending recorded this month.</div>
  }

  return (
    <ul className="breakdown-list">
      {sorted.map(({ categoryId, spentCents }) => {
        const cat = findCategory(categories, categoryId)
        if (!cat) return null
        const pct = max > 0 ? Math.round((spentCents / max) * 100) : 0
        return (
          <li key={categoryId} className="breakdown-row">
            <span className="breakdown-name">
              <span className="cat-dot" style={{ background: cat.color }} aria-hidden="true" />
              {cat.name}
            </span>
            <span className="breakdown-amount">{formatCents(spentCents)}</span>
            <div
              className="breakdown-bar"
              role="img"
              aria-label={`${cat.name}: ${formatCents(spentCents)}`}
            >
              <div
                className="breakdown-bar-fill"
                style={{ width: `${pct}%` }}
              />
            </div>
          </li>
        )
      })}
    </ul>
  )
}
