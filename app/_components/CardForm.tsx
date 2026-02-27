'use client'

import { useState } from 'react'
import ErrorTypeSelect from './ErrorTypeSelect'

interface Props {
  onSuccess: () => void
}

const EMPTY = {
  card_name: '',
  set_name: '',
  card_number: '',
  error_type: '',
  condition: '',
  purchase_price: '',
  notes: '',
}

function Label({ htmlFor, children, required }: { htmlFor: string; children: React.ReactNode; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="block text-xs uppercase tracking-wider text-gray-400 mb-1">
      {children}
      {required && <span className="ml-1 text-violet-400">*</span>}
    </label>
  )
}

const inputClass =
  'w-full bg-surface-card border border-surface-border text-gray-100 rounded-md px-3 py-2 text-sm ' +
  'placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent'

export default function CardForm({ onSuccess }: Props) {
  const [form, setForm] = useState(EMPTY)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  function set(field: keyof typeof EMPTY) {
    return (value: string) => setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(false)

    try {
      const res = await fetch('/api/cards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          purchase_price: form.purchase_price ? Number(form.purchase_price) : null,
        }),
      })

      if (!res.ok) {
        const data = await res.json()
        setError(data.error || 'Something went wrong')
        return
      }

      setForm(EMPTY)
      setSuccess(true)
      onSuccess()
      setTimeout(() => setSuccess(false), 3000)
    } catch {
      setError('Network error — please try again')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-surface-card border border-surface-border rounded-xl p-6 space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <Label htmlFor="card_name" required>Card Name</Label>
          <input
            id="card_name"
            type="text"
            required
            value={form.card_name}
            onChange={(e) => set('card_name')(e.target.value)}
            placeholder="e.g. Charizard ex"
            className={inputClass}
          />
        </div>

        <div>
          <Label htmlFor="set_name" required>Set Name</Label>
          <input
            id="set_name"
            type="text"
            required
            value={form.set_name}
            onChange={(e) => set('set_name')(e.target.value)}
            placeholder="e.g. Obsidian Flames"
            className={inputClass}
          />
        </div>

        <div>
          <Label htmlFor="card_number" required>Card Number</Label>
          <input
            id="card_number"
            type="text"
            required
            value={form.card_number}
            onChange={(e) => set('card_number')(e.target.value)}
            placeholder="e.g. 125/197"
            className={inputClass}
          />
        </div>

        <div>
          <Label htmlFor="error_type" required>Error Type</Label>
          <ErrorTypeSelect
            id="error_type"
            value={form.error_type}
            onChange={set('error_type')}
            required
          />
        </div>

        <div>
          <Label htmlFor="condition">Condition / Grade</Label>
          <input
            id="condition"
            type="text"
            value={form.condition}
            onChange={(e) => set('condition')(e.target.value)}
            placeholder="e.g. PSA 9, Raw NM"
            className={inputClass}
          />
        </div>

        <div>
          <Label htmlFor="purchase_price">Purchase Price (AUD)</Label>
          <input
            id="purchase_price"
            type="number"
            min="0"
            step="0.01"
            value={form.purchase_price}
            onChange={(e) => set('purchase_price')(e.target.value)}
            placeholder="e.g. 45.00"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <Label htmlFor="notes">Notes</Label>
        <textarea
          id="notes"
          rows={2}
          value={form.notes}
          onChange={(e) => set('notes')(e.target.value)}
          placeholder="Any additional details…"
          className={`${inputClass} resize-none`}
        />
      </div>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={loading}
          className="bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500
                     disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold
                     px-6 py-2 rounded-md transition-all text-sm"
        >
          {loading ? 'Logging…' : 'Log Card'}
        </button>

        {success && (
          <span className="text-sm text-green-400">Card logged successfully.</span>
        )}
        {error && (
          <span className="text-sm text-red-400">{error}</span>
        )}
      </div>
    </form>
  )
}
