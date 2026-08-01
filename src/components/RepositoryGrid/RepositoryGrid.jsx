import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import RepositoryCard from '../RepositoryCard/RepositoryCard.jsx'
import LanguageFilter from '../LanguageFilter/LanguageFilter.jsx'
import SortDropdown from '../SortDropdown/SortDropdown.jsx'
import EmptyState from '../EmptyState/EmptyState.jsx'
import { useDebounce } from '../../hooks/useDebounce.js'

export default function RepositoryGrid({ repos }) {
  const [query, setQuery] = useState('')
  const [language, setLanguage] = useState('All')
  const [sort, setSort] = useState('updated')
  const debouncedQuery = useDebounce(query, 250)

  const languages = useMemo(() => {
    const set = new Set(repos.map((r) => r.language).filter(Boolean))
    return Array.from(set).sort()
  }, [repos])

  const filtered = useMemo(() => {
    let list = repos
    if (language !== 'All') list = list.filter((r) => r.language === language)
    if (debouncedQuery.trim()) {
      const q = debouncedQuery.trim().toLowerCase()
      list = list.filter((r) => r.name.toLowerCase().includes(q))
    }

    const sorted = [...list]
    switch (sort) {
      case 'stars':
        sorted.sort((a, b) => b.stargazers_count - a.stargazers_count)
        break
      case 'name-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name))
        break
      case 'name-desc':
        sorted.sort((a, b) => b.name.localeCompare(a.name))
        break
      case 'updated':
      default:
        sorted.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
    }
    return sorted
  }, [repos, language, debouncedQuery, sort])

  if (repos.length === 0) {
    return <EmptyState />
  }

  return (
    <div>
      <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-5">
        <div className="glass flex-1 flex items-center gap-2 rounded-xl px-4 py-2.5">
          <Search size={16} className="text-slate-400 shrink-0" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter repositories by name…"
            className="flex-1 bg-transparent outline-none text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400"
          />
          {query && (
            <button onClick={() => setQuery('')} aria-label="Clear filter" className="text-slate-400 hover:text-slate-600">
              <X size={14} />
            </button>
          )}
        </div>
        <SortDropdown value={sort} onChange={setSort} />
      </div>

      {languages.length > 0 && (
        <div className="mb-6">
          <LanguageFilter languages={languages} active={language} onChange={setLanguage} />
        </div>
      )}

      <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
        {filtered.length} {filtered.length === 1 ? 'repository' : 'repositories'}
      </p>

      {filtered.length === 0 ? (
        <EmptyState
          title="No repositories match"
          message="Try a different name, or clear the language filter."
        />
      ) : (
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((repo, i) => (
              <RepositoryCard key={repo.id} repo={repo} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  )
}
