import { motion } from 'framer-motion'
import { AlertTriangle, RotateCcw, SearchX, TimerReset, WifiOff } from 'lucide-react'

const ICONS = {
  network: WifiOff,
  'not-found': SearchX,
  'rate-limit': TimerReset,
  unknown: AlertTriangle,
}

export default function ErrorState({ error, onRetry }) {
  const Icon = ICONS[error?.type] || AlertTriangle

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="glass rounded-3xl p-10 sm:p-14 flex flex-col items-center text-center max-w-md mx-auto"
    >
      <span className="grid place-items-center size-16 rounded-2xl bg-rose-400/15 text-rose-500 mb-5">
        <Icon size={28} />
      </span>
      <h2 className="font-display font-semibold text-xl text-slate-900 dark:text-white mb-2">
        {error?.title || 'Something went wrong'}
      </h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
        {error?.message || 'Please try again.'}
      </p>
      <button
        onClick={onRetry}
        className="btn-gradient flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium text-white"
      >
        <RotateCcw size={15} /> Try again
      </button>
    </motion.div>
  )
}
