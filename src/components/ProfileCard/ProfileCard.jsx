import { motion } from 'framer-motion'
import {
  Users, UserPlus, BookMarked, Building2, MapPin, Link2, ExternalLink, Star, Copy, Check,
} from 'lucide-react'
import { useState } from 'react'
import { useFavorites } from '../../context/FavoritesContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { formatCount } from '../../utils/format.js'

const STATS = [
  { key: 'followers', label: 'Followers', icon: Users },
  { key: 'following', label: 'Following', icon: UserPlus },
  { key: 'public_repos', label: 'Repositories', icon: BookMarked },
]

export default function ProfileCard({ profile }) {
  const { favoriteProfiles, toggleFavoriteProfile } = useFavorites()
  const { showToast } = useToast()
  const [copied, setCopied] = useState(false)
  const isFavorite = favoriteProfiles.includes(profile.login)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(profile.html_url)
    setCopied(true)
    showToast('Profile URL copied')
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="glass rounded-3xl p-6 sm:p-8"
    >
      <div className="flex flex-col sm:flex-row gap-6 items-start">
        <img
          src={profile.avatar_url}
          alt={`${profile.login} avatar`}
          className="size-24 sm:size-28 rounded-2xl ring-4 ring-white/60 dark:ring-white/10 shadow-lg shrink-0"
          loading="lazy"
        />

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="font-display font-semibold text-2xl sm:text-3xl text-slate-900 dark:text-white">
                {profile.name || profile.login}
              </h1>
              <p className="text-indigo-500 dark:text-indigo-400 font-medium font-mono-num">
                @{profile.login}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleFavoriteProfile(profile.login)}
                aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                className={`grid place-items-center size-9 rounded-xl border transition-colors ${
                  isFavorite
                    ? 'bg-amber-400/15 border-amber-400/40 text-amber-500'
                    : 'border-slate-200/70 dark:border-white/10 text-slate-500 hover:text-amber-500'
                }`}
              >
                <Star size={16} fill={isFavorite ? 'currentColor' : 'none'} />
              </button>
              <button
                onClick={handleCopy}
                aria-label="Copy profile URL"
                className="grid place-items-center size-9 rounded-xl border border-slate-200/70 dark:border-white/10 text-slate-500 hover:text-indigo-500 transition-colors"
              >
                {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
              </button>
              <a
                href={profile.html_url}
                target="_blank"
                rel="noreferrer"
                className="btn-gradient flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium text-white"
              >
                Open profile <ExternalLink size={14} />
              </a>
            </div>
          </div>

          {profile.bio && (
            <p className="mt-3 text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
              {profile.bio}
            </p>
          )}

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
            {profile.company && (
              <span className="flex items-center gap-1.5">
                <Building2 size={14} /> {profile.company}
              </span>
            )}
            {profile.location && (
              <span className="flex items-center gap-1.5">
                <MapPin size={14} /> {profile.location}
              </span>
            )}
            {profile.blog && (
              <a
                href={profile.blog.startsWith('http') ? profile.blog : `https://${profile.blog}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-indigo-500 transition-colors"
              >
                <Link2 size={14} /> {profile.blog}
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
        {STATS.map((stat) => (
          <div
            key={stat.key}
            className="glass-strong rounded-2xl px-3 py-3.5 sm:px-4 flex flex-col items-center sm:items-start gap-1"
          >
            <span className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <stat.icon size={13} /> {stat.label}
            </span>
            <span className="font-display font-semibold text-xl sm:text-2xl text-slate-900 dark:text-white font-mono-num">
              {formatCount(profile[stat.key])}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
