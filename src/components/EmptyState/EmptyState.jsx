import { motion } from 'framer-motion'
import { FolderGit2 } from 'lucide-react'

export default function EmptyState({
  title = 'No repositories yet',
  message = "This profile hasn't published any public repositories.",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="glass rounded-3xl p-10 sm:p-14 flex flex-col items-center text-center"
    >
      <span className="grid place-items-center size-16 rounded-2xl bg-indigo-400/10 text-indigo-400 mb-5">
        <FolderGit2 size={28} />
      </span>
      <h2 className="font-display font-semibold text-xl text-slate-900 dark:text-white mb-2">
        {title}
      </h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm">{message}</p>
    </motion.div>
  )
}
