interface Props {
  hasAnyExpenses: boolean
  onFocusAdd: () => void
}

export function EmptyState({ hasAnyExpenses, onFocusAdd }: Props) {
  return (
    <div className="ledger-empty">
      <h3>{hasAnyExpenses ? 'Nothing this month' : 'Nothing here yet'}</h3>
      <p>
        {hasAnyExpenses
          ? 'No expenses in this month. Add one below or move to another month.'
          : 'Every expense you add shows up here, grouped by day. Start with your first one.'}
      </p>
      <button type="button" className="btn-primary" onClick={onFocusAdd}>
        Add your first expense
      </button>
    </div>
  )
}
