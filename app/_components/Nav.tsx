'use client'

type Section = 'collection' | 'lookup'

interface Props {
  active: Section
  onChange: (s: Section) => void
}

export default function Nav({ active, onChange }: Props) {
  return (
    <header className="sticky top-0 z-10 border-b border-surface-border bg-surface-card/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center gap-6 h-14">
        <div className="flex items-center gap-2.5">
          <span className="text-lg font-bold gradient-text tracking-tight">Poke404</span>
          <span className="hidden sm:block text-xs text-gray-600 font-mono">#404 error tracker</span>
        </div>
        <nav className="flex gap-1 ml-auto sm:ml-0">
          <button
            onClick={() => onChange('collection')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
              active === 'collection'
                ? 'bg-violet-600/20 text-violet-300 border border-violet-600/30'
                : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
            }`}
          >
            My Collection
          </button>
          <button
            onClick={() => onChange('lookup')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
              active === 'lookup'
                ? 'bg-violet-600/20 text-violet-300 border border-violet-600/30'
                : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
            }`}
          >
            Price Lookup
          </button>
        </nav>
      </div>
    </header>
  )
}
