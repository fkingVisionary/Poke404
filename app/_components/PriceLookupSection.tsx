'use client'

import { useState } from 'react'
import ErrorTypeSelect from './ErrorTypeSelect'
import EbayResult from './EbayResult'

const inputClass =
  'w-full bg-surface-card border border-surface-border text-gray-100 rounded-md px-3 py-2 text-sm ' +
  'placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent'

export default function PriceLookupSection() {
  const [cardName, setCardName] = useState('')
  const [errorType, setErrorType] = useState('')
  const [result, setResult] = useState<{ url: string; query: string } | null>(null)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    // Build search query: "{card name} {error type} pokemon"
    // URLSearchParams encodes spaces as + and special chars as %XX — exactly what eBay expects
    const parts = [cardName.trim(), errorType, 'pokemon'].filter(Boolean)
    const searchTerm = parts.join(' ')

    const params = new URLSearchParams({
      _nkw: searchTerm,
      LH_Sold: '1',
      LH_Complete: '1',
    })

    const url = `https://www.ebay.com.au/sch/i.html?${params.toString()}`
    setResult({ url, query: searchTerm })
  }

  return (
    <section className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-100">eBay Sold Comps</h1>
        <p className="text-sm text-gray-500 mt-1">
          Build a sold listings search for any error card on eBay Australia.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-surface-card border border-surface-border rounded-xl p-6 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="lookup_card" className="block text-xs uppercase tracking-wider text-gray-400 mb-1">
              Card Name <span className="text-violet-400">*</span>
            </label>
            <input
              id="lookup_card"
              type="text"
              required
              value={cardName}
              onChange={(e) => setCardName(e.target.value)}
              placeholder="e.g. Charizard VMAX"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="lookup_error" className="block text-xs uppercase tracking-wider text-gray-400 mb-1">
              Error Type <span className="text-violet-400">*</span>
            </label>
            <ErrorTypeSelect
              id="lookup_error"
              value={errorType}
              onChange={setErrorType}
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500
                     text-white font-semibold px-6 py-2 rounded-md transition-all text-sm"
        >
          Build Search
        </button>
      </form>

      {result && <EbayResult url={result.url} query={result.query} />}
    </section>
  )
}
