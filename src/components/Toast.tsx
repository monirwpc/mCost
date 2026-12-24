import type { ToastMessage } from '../types'
import { Icon } from './Icon'

interface Props {
  toasts: ToastMessage[]
  onDismiss: (id: string) => void
}

export function ToastRegion({ toasts, onDismiss }: Props) {
  return (
    <div className="toast-region" role="status" aria-live="polite">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast-${t.kind}`}>
          {t.kind === 'error' && <Icon name="alert" size={16} />}
          {t.kind === 'success' && <Icon name="check" size={16} />}
          <span className="toast-text">{t.text}</span>
          {t.action && (
            <button
              type="button"
              className="toast-action"
              onClick={() => {
                t.action!.run()
                onDismiss(t.id)
              }}
            >
              {t.action.label}
            </button>
          )}
          <button
            type="button"
            className="toast-dismiss"
            aria-label="Dismiss"
            onClick={() => onDismiss(t.id)}
          >
            <Icon name="x" size={14} />
          </button>
        </div>
      ))}
    </div>
  )
}
