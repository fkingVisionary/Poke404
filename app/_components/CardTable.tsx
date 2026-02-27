'use client'

import { Card } from '@/lib/db'

interface Props {
  cards: Card[]
  onDelete: (id: number) => void
}

export default function CardTable({ cards, onDelete }: Props) {
  if (cards.length === 0) {
    return (
      <div className="rounded-xl border border-surface-border bg-surface-card py-16 text-center">
        <p className="text-gray-500 text-sm">No cards logged yet.</p>
        <p className="text-gray-600 text-xs mt-1">Add your first error card using the form above.</p>
      </div>
    )
  }

  async function handleDelete(id: number) {
    await fetch(`/api/cards/${id}`, { method: 'DELETE' })
    onDelete(id)
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-surface-border">
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="border-b border-surface-border bg-surface-card">
            <th className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-gray-400">Card</th>
            <th className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-gray-400">Set</th>
            <th className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-gray-400">#</th>
            <th className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-gray-400">Error Type</th>
            <th className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-gray-400">Grade</th>
            <th className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-gray-400">Price</th>
            <th className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-gray-400">Notes</th>
            <th className="px-4 py-3 text-xs font-medium uppercase tracking-wider text-gray-400">Added</th>
            <th className="px-4 py-3"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-surface-border">
          {cards.map((card) => (
            <tr key={card.id} className="hover:bg-surface-card/60 transition-colors group">
              <td className="px-4 py-3 font-medium text-gray-100 whitespace-nowrap">{card.card_name}</td>
              <td className="px-4 py-3 text-gray-400 whitespace-nowrap">{card.set_name}</td>
              <td className="px-4 py-3 text-gray-400 font-mono text-xs">{card.card_number}</td>
              <td className="px-4 py-3 whitespace-nowrap">
                <span className="inline-block px-2 py-0.5 rounded-full text-xs bg-violet-900/40 text-violet-300 border border-violet-800/50">
                  {card.error_type}
                </span>
              </td>
              <td className="px-4 py-3 text-gray-400 text-xs">{card.condition ?? '—'}</td>
              <td className="px-4 py-3 text-gray-300 text-xs whitespace-nowrap">
                {card.purchase_price != null ? `$${card.purchase_price.toFixed(2)}` : '—'}
              </td>
              <td className="px-4 py-3 text-gray-500 text-xs max-w-xs">
                <span className="truncate block max-w-[160px]" title={card.notes ?? undefined}>
                  {card.notes ?? '—'}
                </span>
              </td>
              <td className="px-4 py-3 text-gray-600 text-xs whitespace-nowrap">
                {new Date(card.created_at).toLocaleDateString('en-AU')}
              </td>
              <td className="px-4 py-3">
                <button
                  onClick={() => handleDelete(card.id)}
                  className="text-gray-600 hover:text-red-400 text-xs transition-colors opacity-0 group-hover:opacity-100"
                  title="Delete card"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
