'use client'

import { useEffect, useState } from 'react'
import CardForm from './CardForm'
import CardTable from './CardTable'
import { Card } from '@/lib/db'

export default function CollectionSection() {
  const [cards, setCards] = useState<Card[]>([])
  const [loading, setLoading] = useState(true)

  async function fetchCards() {
    try {
      const res = await fetch('/api/cards')
      const data = await res.json()
      setCards(data)
    } catch {
      // silently fail — table will show empty state
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCards()
  }, [])

  function handleDelete(id: number) {
    setCards((prev) => prev.filter((c) => c.id !== id))
  }

  return (
    <section className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-100">Log a Card</h1>
        <p className="text-sm text-gray-500 mt-1">Record a new error card in your collection.</p>
      </div>

      <CardForm onSuccess={fetchCards} />

      <div>
        <div className="flex items-baseline gap-3 mb-4">
          <h2 className="text-xl font-semibold text-gray-100">My Collection</h2>
          {!loading && (
            <span className="text-sm text-gray-500">
              {cards.length} {cards.length === 1 ? 'card' : 'cards'}
            </span>
          )}
        </div>

        {loading ? (
          <div className="rounded-xl border border-surface-border bg-surface-card py-16 text-center">
            <p className="text-gray-500 text-sm">Loading…</p>
          </div>
        ) : (
          <CardTable cards={cards} onDelete={handleDelete} />
        )}
      </div>
    </section>
  )
}
