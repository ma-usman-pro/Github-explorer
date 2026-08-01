import { useState, useRef, useEffect } from 'react'
import { Search, Loader2, Clock, X } from 'lucide-react'

export default function SearchBar({
  value,
  onChange,
  onSubmit,
  loading = false,
  placeholder = 'Search a GitHub username…',
  suggestions = [],
  onClearSuggestions,
  size = 'lg',
}) {
  const [focused, setFocused] = useState(false)
  const wrapperRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setFocused(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const showSuggestions = focused && suggestions.length > 0 && value.trim() === ''

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(value)
    setFocused(false)
  }

  const isLg = size === 'lg'

  return (
    <form onSubmit={handleSubmit} className="relative w-full" ref={wrapperRef}>
      <div
        className={`glass-strong relative flex items-center gap-2 rounded-2xl transition-shadow ${
          isLg ? 'px-5 py-2' : 'px-4 py-1'
        } ${focused ? 'ring-2 ring-indigo-400/60 shadow-lg shadow-indigo-500/10' : 'shadow-sm'}`}
      >
        <Search size={isLg ? 20 : 17} className="text-slate-400 shrink-0" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          placeholder={placeholder}
          autoComplete="off"
          spellCheck="false"
          className={`flex-1 bg-transparent outline-none text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 ${
            isLg ? 'py-3 text-base sm:text-lg' : 'py-2.5 text-sm'
          }`}
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Clear search"
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 shrink-0"
          >
            <X size={16} />
          </button>
        )}
        <button
          type="submit"
          disabled={loading || !value.trim()}
          className={`btn-gradient shrink-0 rounded-xl text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 ${
            isLg ? 'px-5 py-2.5 text-sm sm:text-base' : 'px-4 py-1.5 text-sm'
          }`}
        >
          {loading ? <Loader2 size={16} className="animate-spin" /> : null}
          {loading ? 'Searching' : 'Search'}
        </button>
      </div>

      {showSuggestions && (
        <div className="absolute left-0 right-0 mt-2 glass-strong rounded-2xl p-2 shadow-lg shadow-indigo-500/10 z-10">
          <div className="flex items-center justify-between px-2 py-1">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">
              Recent searches
            </span>
            <button
              type="button"
              onClick={onClearSuggestions}
              className="text-xs text-slate-400 hover:text-indigo-500"
            >
              Clear
            </button>
          </div>
          <ul>
            {suggestions.map((s) => (
              <li key={s}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(s)
                    onSubmit(s)
                    setFocused(false)
                  }}
                  className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-sm text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-white/5 transition-colors"
                >
                  <Clock size={14} className="text-slate-400" />
                  {s}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </form>
  )
}
