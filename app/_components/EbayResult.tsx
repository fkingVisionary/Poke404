'use client'

interface Props {
  url: string
  query: string
}

export default function EbayResult({ url, query }: Props) {
  return (
    <div className="rounded-xl border border-surface-border bg-surface-card p-5 space-y-4">
      <div>
        <p className="text-xs uppercase tracking-wider text-gray-500 mb-1.5">Search Query</p>
        <p className="font-mono text-sm text-violet-300 break-all">{query}</p>
      </div>
      <div>
        <p className="text-xs uppercase tracking-wider text-gray-500 mb-1.5">Constructed URL</p>
        <p className="font-mono text-xs text-gray-500 break-all leading-relaxed">{url}</p>
      </div>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-600 to-blue-600
                   hover:from-violet-500 hover:to-blue-500 text-white font-semibold
                   px-5 py-2 rounded-md transition-all text-sm"
      >
        Open eBay Sold Listings
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
          />
        </svg>
      </a>
    </div>
  )
}
