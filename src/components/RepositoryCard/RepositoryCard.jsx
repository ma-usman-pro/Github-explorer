import { motion } from 'framer-motion'
import { Star, GitFork, CircleDot, ExternalLink, Lock, Globe2, Copy, Check } from 'lucide-react'
import { useState } from 'react'
import { useFavorites } from '../../context/FavoritesContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { formatCount, formatRelativeDate, languageColor } from '../../utils/format.js'

export default function RepositoryCard({ repo, index = 0 }) {
  const { favoriteRepos, toggleFavoriteRepo } = useFavorites()
  const { showToast } = useToast()
  const [copied, setCopied] = useState(false)
  const isFavorite = favoriteRepos.includes(repo.full_name)

  const handleCopy = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    await navigator.clipboard.writeText(repo.html_url)
    setCopied(true)
    showToast('Repository URL copied')
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12, transition: { duration: 0.15 } }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.3) }}
      whileHover={{ y: -4 }}
      className="group relative glass rounded-2xl p-5 flex flex-col hover:shadow-xl hover:shadow-indigo-500/10 hover:border-indigo-300/40 transition-shadow"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-display font-semibold text-slate-900 dark:text-white truncate pr-2">
          {repo.name}
        </h3>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => toggleFavoriteRepo(repo.full_name)}
            aria-label={isFavorite ? 'Unfavorite repository' : 'Favorite repository'}
            className={isFavorite ? 'text-amber-500' : 'text-slate-300 dark:text-slate-600 hover:text-amber-500'}
          >
            <Star size={16} fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
          <button
            onClick={handleCopy}
            aria-label="Copy repository URL"
            className="text-slate-300 dark:text-slate-600 hover:text-indigo-500"
          >
            {copied ? <Check size={15} className="text-emerald-500" /> : <Copy size={15} />}
          </button>
        </div>
      </div>

      <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400 line-clamp-2 min-h-[2.5rem]">
        {repo.description || 'No description provided.'}
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400">
        {repo.language && (
          <span className="flex items-center gap-1.5">
            <span
              className="size-2.5 rounded-full"
              style={{ backgroundColor: languageColor(repo.language) }}
            />
            {repo.language}
          </span>
        )}
        <span className="flex items-center gap-1 font-mono-num">
          <Star size={13} /> {formatCount(repo.stargazers_count)}
        </span>
        <span className="flex items-center gap-1 font-mono-num">
          <GitFork size={13} /> {formatCount(repo.forks_count)}
        </span>
        <span className="flex items-center gap-1 font-mono-num">
          <CircleDot size={13} /> {formatCount(repo.open_issues_count)}
        </span>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="flex items-center gap-1">
            {repo.private ? <Lock size={12} /> : <Globe2 size={12} />}
            {repo.private ? 'Private' : 'Public'}
          </span>
          <span>· Updated {formatRelativeDate(repo.updated_at || repo.pushed_at)}</span>
        </div>
        <a
          href={repo.html_url}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1 text-xs font-medium text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          Open <ExternalLink size={12} />
        </a>
      </div>
    </motion.article>
  )
}
