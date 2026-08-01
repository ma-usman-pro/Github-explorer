import { motion } from 'framer-motion'
import { SlidersHorizontal, Star, Moon, Zap } from 'lucide-react'

const FEATURES = [
  {
    icon: Zap,
    title: 'Instant lookups',
    description: 'Debounced, cached requests pull profile and repo data the moment you stop typing.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Filter & sort',
    description: 'Narrow by language, then sort by stars, recency, or name — all client-side, no reloads.',
  },
  {
    icon: Star,
    title: 'Favorites that stick',
    description: 'Star profiles and repos to keep a shortlist, saved to this browser automatically.',
  },
  {
    icon: Moon,
    title: 'Built for both themes',
    description: 'A light and dark palette tuned for long research sessions, remembered across visits.',
  },
]

export default function FeatureSection() {
  return (
    <section className="relative px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="glass rounded-2xl p-5 hover:shadow-lg hover:shadow-indigo-500/10 hover:-translate-y-1 transition-all"
            >
              <span className="grid place-items-center size-10 rounded-xl btn-gradient text-white mb-4">
                <feature.icon size={18} />
              </span>
              <h3 className="font-display font-semibold text-slate-900 dark:text-white mb-1.5">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
