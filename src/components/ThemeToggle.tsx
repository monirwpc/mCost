import type { ThemeMode } from '../types'
import { Icon } from './Icon'

interface Props {
  mode: ThemeMode
  onChange: (mode: ThemeMode) => void
}

const MODES: Array<{ value: ThemeMode; label: string; icon: 'sun' | 'moon' | 'system' }> = [
  { value: 'light', label: 'Light', icon: 'sun' },
  { value: 'dark', label: 'Dark', icon: 'moon' },
  { value: 'system', label: 'System', icon: 'system' },
]

export function ThemeToggle({ mode, onChange }: Props) {
  return (
    <div className="theme-toggle" role="group" aria-label="Theme">
      {MODES.map(m => (
        <button
          key={m.value}
          type="button"
          className="theme-option"
          aria-pressed={mode === m.value}
          title={m.label}
          onClick={() => onChange(m.value)}
        >
          <Icon name={m.icon} size={14} />
          <span className="theme-label">{m.label}</span>
        </button>
      ))}
    </div>
  )
}
