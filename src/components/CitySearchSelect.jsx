import { useState } from 'react'
import { useLang } from '../i18n.jsx'

// Searchable city picker: shows 3 suggested cities when empty, filters as you type.
// Replaces long <select> city dropdowns.
//   cities   → array of specific city names (without the "all" option)
//   value    → current value (allValue means "all")
//   onChange → (city) => void
export default function CitySearchSelect({ cities, value, onChange, allValue, allLabel, placeholder, className = '' }) {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  const isAll = value === allValue
  const q = query.trim().toLowerCase()
  const matches = cities.filter((c) => c.toLowerCase().includes(q))
  const list = q ? matches : cities.slice(0, 3)

  const select = (c) => { onChange(c); setQuery(''); setOpen(false) }

  return (
    <div className="relative">
      <input
        className={className}
        placeholder={placeholder || allLabel}
        value={open ? query : (isAll ? '' : value)}
        onFocus={() => { setOpen(true); setQuery('') }}
        onChange={(e) => { setQuery(e.target.value); setOpen(true) }}
        onBlur={() => setTimeout(() => setOpen(false), 120)}
      />
      {!isAll && !open && (
        <button
          onMouseDown={(e) => { e.preventDefault(); select(allValue) }}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          aria-label="Limpiar"
        >
          ×
        </button>
      )}
      {open && (
        <div className="absolute left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-30 max-h-56 overflow-auto">
          <button onMouseDown={(e) => { e.preventDefault(); select(allValue) }}
            className="w-full text-left px-3 py-1.5 text-sm text-gray-500 hover:bg-gray-50">
            {allLabel}
          </button>
          {!q && <p className="px-3 py-1 text-[10px] text-gray-400 uppercase tracking-wide">{t('g_suggested')}</p>}
          {list.length ? list.map((c) => (
            <button key={c} onMouseDown={(e) => { e.preventDefault(); select(c) }}
              className="w-full text-left px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50">
              {c}
            </button>
          )) : <p className="px-3 py-1.5 text-sm text-gray-400">{t('g_no_results')}</p>}
        </div>
      )}
    </div>
  )
}
