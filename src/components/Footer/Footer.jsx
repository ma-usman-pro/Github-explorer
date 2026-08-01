import { GitBranch } from 'lucide-react'

function GithubMark(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.11-3.2.7-3.88-1.36-3.88-1.36-.52-1.34-1.28-1.7-1.28-1.7-1.04-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.8 1.19 1.83 1.19 3.09 0 4.43-2.69 5.41-5.25 5.7.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .3.2.66.79.55A10.51 10.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="px-4 pb-8 pt-6">
      <div className="mx-auto max-w-6xl glass rounded-2xl px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="grid place-items-center size-8 rounded-lg btn-gradient text-white">
            <GitBranch size={15} strokeWidth={2.5} />
          </span>
          <span className="font-display font-semibold text-slate-800 dark:text-white">
            Repo Atlas
          </span>
        </div>

        <p className="text-sm text-slate-500 dark:text-slate-400 text-center">
          Data from the{' '}
          <a
            href="https://docs.github.com/en/rest"
            target="_blank"
            rel="noreferrer"
            className="underline decoration-dotted hover:text-indigo-500"
          >
            GitHub REST API
          </a>
          . Not affiliated with GitHub, Inc.
        </p>

        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-500 transition-colors"
        >
          <GithubMark className="size-4" />
          github.com
        </a>
      </div>
    </footer>
  )
}
