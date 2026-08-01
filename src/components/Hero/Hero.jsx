import { motion } from 'framer-motion'
import SearchBar from '../SearchBar/SearchBar.jsx'

const EXAMPLE_USERS = ['facebook', 'microsoft', 'vercel', 'openai']

export default function Hero({ value, onChange, onSubmit, loading, suggestions, onClearSuggestions }) {
  return (
    <section className="relative overflow-hidden px-4 pt-16 pb-20 sm:pt-24 sm:pb-28">
      {/* Ambient gradient orbs */}
      <div className="pointer-events-none absolute -top-32 -left-24 size-96 rounded-full bg-indigo-400/30 blur-[100px]" />
      <div className="pointer-events-none absolute -top-16 right-0 size-96 rounded-full bg-violet-400/25 blur-[110px]" />
      <div className="pointer-events-none absolute top-40 left-1/2 -translate-x-1/2 size-[30rem] rounded-full bg-cyan-300/15 blur-[120px]" />
      {/* Commit-graph dotted texture, fading toward the edges */}
      <div
        className="pointer-events-none absolute inset-0 graph-bg opacity-[0.35] dark:opacity-[0.15]"
        style={{ maskImage: 'radial-gradient(ellipse 60% 50% at 50% 30%, black, transparent)' }}
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-1.5 rounded-full glass px-3.5 py-1.5 text-xs font-medium text-indigo-600 dark:text-indigo-300 mb-6"
        >
          Powered by the GitHub REST API
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="font-display font-semibold tracking-tight text-4xl sm:text-5xl md:text-6xl text-slate-900 dark:text-white leading-[1.08]"
        >
          Every profile's repos,
          <br />
          <span className="gradient-text">mapped in one view.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto"
        >
          Type any GitHub username to pull up their profile and repositories,
          then filter, sort, and favorite the ones worth remembering.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          className="mt-8 max-w-xl mx-auto"
        >
          <SearchBar
            value={value}
            onChange={onChange}
            onSubmit={onSubmit}
            loading={loading}
            suggestions={suggestions}
            onClearSuggestions={onClearSuggestions}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          className="mt-5 flex flex-wrap items-center justify-center gap-2"
        >
          <span className="text-xs text-slate-400 mr-1">Try:</span>
          {EXAMPLE_USERS.map((user) => (
            <button
              key={user}
              onClick={() => onSubmit(user)}
              className="text-xs font-mono-num px-3 py-1.5 rounded-lg glass text-slate-600 dark:text-slate-300 hover:text-indigo-500 hover:border-indigo-300 transition-colors"
            >
              {user}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
