function Shimmer({ className = '' }) {
  return (
    <div
      className={`relative overflow-hidden rounded-md bg-slate-200/70 dark:bg-white/5 ${className}`}
    >
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.6s_infinite] bg-gradient-to-r from-transparent via-white/60 dark:via-white/10 to-transparent" />
    </div>
  )
}

export function ProfileSkeleton() {
  return (
    <div className="glass rounded-3xl p-6 sm:p-8 animate-pulse">
      <div className="flex flex-col sm:flex-row gap-6 items-start">
        <Shimmer className="size-24 sm:size-28 rounded-2xl shrink-0" />
        <div className="flex-1 w-full space-y-3">
          <Shimmer className="h-7 w-48" />
          <Shimmer className="h-4 w-32" />
          <Shimmer className="h-4 w-full max-w-md" />
          <Shimmer className="h-4 w-2/3 max-w-sm" />
        </div>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
        {[0, 1, 2].map((i) => (
          <Shimmer key={i} className="h-16 rounded-2xl" />
        ))}
      </div>
    </div>
  )
}

export function RepoCardSkeleton() {
  return (
    <div className="glass rounded-2xl p-5 animate-pulse">
      <Shimmer className="h-5 w-2/3 mb-3" />
      <Shimmer className="h-3.5 w-full mb-1.5" />
      <Shimmer className="h-3.5 w-4/5 mb-4" />
      <div className="flex gap-3 mb-4">
        <Shimmer className="h-3 w-14" />
        <Shimmer className="h-3 w-10" />
        <Shimmer className="h-3 w-10" />
      </div>
      <Shimmer className="h-3 w-1/2" />
    </div>
  )
}

export function RepoGridSkeleton({ count = 6 }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <RepoCardSkeleton key={i} />
      ))}
    </div>
  )
}
