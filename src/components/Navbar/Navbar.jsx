import { Link } from 'react-router-dom'
import { GitBranch, Moon, Sun } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext.jsx'

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <nav className="mx-auto max-w-6xl glass rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between shadow-sm shadow-indigo-500/5">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="grid place-items-center size-9 rounded-xl btn-gradient text-white shadow-md shadow-indigo-500/30 group-hover:scale-105 transition-transform">
            <GitBranch size={18} strokeWidth={2.5} />
          </span>
          <span className="font-display font-semibold text-lg tracking-tight text-slate-900 dark:text-white">
            Repo Atlas
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <a
            href="https://docs.github.com/en/rest"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-block text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors px-3 py-2"
          >
            API docs
          </a>
          <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="grid place-items-center size-9 rounded-xl border border-slate-200/70 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-indigo-500 hover:border-indigo-300 dark:hover:border-indigo-400/40 transition-colors"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>
      </nav>
    </header>
  )
}
