import { languageColor } from '../../utils/format.js'

export default function LanguageFilter({ languages, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onChange('All')}
        className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
          active === 'All'
            ? 'btn-gradient text-white'
            : 'glass text-slate-600 dark:text-slate-300 hover:text-indigo-500'
        }`}
      >
        All
      </button>
      {languages.map((lang) => (
        <button
          key={lang}
          onClick={() => onChange(lang)}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            active === lang
              ? 'btn-gradient text-white'
              : 'glass text-slate-600 dark:text-slate-300 hover:text-indigo-500'
          }`}
        >
          <span
            className="size-2 rounded-full"
            style={{ backgroundColor: active === lang ? 'white' : languageColor(lang) }}
          />
          {lang}
        </button>
      ))}
    </div>
  )
}
