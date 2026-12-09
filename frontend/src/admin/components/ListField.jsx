import { Plus, Trash2 } from 'lucide-react'

import { inputClass } from './Field'

function ListField({ label, hint, value = [], onChange, placeholder = 'Add an item' }) {
  const update = (index, nextValue) => {
    const next = [...value]
    next[index] = nextValue
    onChange(next)
  }

  const remove = (index) => onChange(value.filter((_, itemIndex) => itemIndex !== index))
  const add = () => onChange([...value, ''])

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <span className="text-[13px] font-semibold text-navy">{label}</span>
        <button
          type="button"
          onClick={add}
          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-orange transition hover:text-brand-orange-dark"
        >
          <Plus className="h-3.5 w-3.5" />
          Add
        </button>
      </div>

      {hint && <p className="mt-1 text-xs text-navy/45">{hint}</p>}

      <div className="mt-2 space-y-2">
        {value.length === 0 && (
          <p className="rounded-lg border border-dashed border-navy/15 px-3 py-3 text-xs text-navy/40">
            No items yet. Click Add to create one.
          </p>
        )}

        {value.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <input
              type="text"
              value={item}
              placeholder={placeholder}
              onChange={(event) => update(index, event.target.value)}
              className={inputClass}
            />
            <button
              type="button"
              onClick={() => remove(index)}
              className="rounded-lg p-2 text-navy/40 transition hover:bg-red-50 hover:text-red-600"
              aria-label={`Remove item ${index + 1}`}
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ListField
