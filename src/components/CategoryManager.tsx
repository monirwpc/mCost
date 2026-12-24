import { useRef, useState } from 'react'
import type { Category, CategoryId } from '../types'
import { CATEGORY_COLORS, OTHER_CATEGORY_ID } from '../lib/categories'
import { Icon } from './Icon'

interface Props {
  categories: Category[]
  onAdd: (name: string, color: string) => void
  onRename: (id: CategoryId, name: string) => void
  onRecolor: (id: CategoryId, color: string) => void
  onRemove: (id: CategoryId) => Category | null
}

export function CategoryManager({ categories, onAdd, onRename, onRecolor, onRemove }: Props) {
  const [newName, setNewName] = useState('')
  const [pickerFor, setPickerFor] = useState<CategoryId | null>(null)

  const submit = () => {
    const name = newName.trim()
    if (!name) return
    onAdd(name, CATEGORY_COLORS[categories.length % CATEGORY_COLORS.length])
    setNewName('')
  }

  return (
    <details className="category-manager">
      <summary>Categories</summary>

      <form
        className="cat-add-row"
        onSubmit={e => {
          e.preventDefault()
          submit()
        }}
      >
        <input
          aria-label="New category name"
          placeholder="New category"
          value={newName}
          onChange={e => setNewName(e.target.value)}
        />
        <button type="submit" className="btn-ghost" disabled={!newName.trim()}>
          <Icon name="plus" size={14} /> Add
        </button>
      </form>

      <ul className="cat-list">
        {categories.map(cat => (
          <CategoryRow
            key={cat.id}
            cat={cat}
            pickerOpen={pickerFor === cat.id}
            onTogglePicker={() => setPickerFor(pickerFor === cat.id ? null : cat.id)}
            onRename={onRename}
            onRecolor={onRecolor}
            onRemove={onRemove}
          />
        ))}
      </ul>
    </details>
  )
}

function CategoryRow({
  cat,
  pickerOpen,
  onTogglePicker,
  onRename,
  onRecolor,
  onRemove,
}: {
  cat: Category
  pickerOpen: boolean
  onTogglePicker: () => void
  onRename: Props['onRename']
  onRecolor: Props['onRecolor']
  onRemove: Props['onRemove']
}) {
  const [editingName, setEditingName] = useState(false)
  const [nameDraft, setNameDraft] = useState(cat.name)
  const inputRef = useRef<HTMLInputElement>(null)
  const isOther = cat.id === OTHER_CATEGORY_ID

  const commitRename = () => {
    const name = nameDraft.trim()
    if (name) onRename(cat.id, name)
    else setNameDraft(cat.name)
    setEditingName(false)
  }

  return (
    <li className="cat-row">
      <span className="cat-dot" style={{ background: cat.color }} aria-hidden="true" />
      {editingName ? (
        <input
          ref={inputRef}
          className="cat-rename-input"
          aria-label={`Rename ${cat.name}`}
          value={nameDraft}
          onChange={e => setNameDraft(e.target.value)}
          onBlur={commitRename}
          onKeyDown={e => {
            if (e.key === 'Enter') commitRename()
            if (e.key === 'Escape') {
              setNameDraft(cat.name)
              setEditingName(false)
            }
          }}
          autoFocus
        />
      ) : (
        <span className="cat-name" title={isOther ? 'Protected category' : undefined}>
          {cat.name}
          {isOther && <span className="cat-lock">locked</span>}
        </span>
      )}

      <button
        type="button"
        className="icon-btn cat-swatch"
        aria-label={`Change color of ${cat.name}`}
        onClick={onTogglePicker}
      >
        <span className="cat-dot cat-dot-lg" style={{ background: cat.color }} aria-hidden="true" />
      </button>

      {isOther ? (
        <button type="button" className="icon-btn" aria-label="Protected" disabled title="Cannot delete the Other category">
          <Icon name="trash" size={15} />
        </button>
      ) : (
        <>
          <button
            type="button"
            className="icon-btn"
            aria-label={`Rename ${cat.name}`}
            onClick={() => {
              setNameDraft(cat.name)
              setEditingName(true)
            }}
          >
            <Icon name="pencil" size={15} />
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label={`Delete ${cat.name}`}
            onClick={() => onRemove(cat.id)}
          >
            <Icon name="trash" size={15} />
          </button>
        </>
      )}

      {pickerOpen && (
        <div className="cat-picker" role="group" aria-label={`Color for ${cat.name}`}>
          {CATEGORY_COLORS.map(color => (
            <button
              key={color}
              type="button"
              className="cat-color-opt"
              aria-label={color}
              aria-pressed={cat.color === color}
              style={{ background: color }}
              onClick={() => {
                onRecolor(cat.id, color)
              }}
            />
          ))}
        </div>
      )}
    </li>
  )
}