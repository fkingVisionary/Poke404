import { NextRequest, NextResponse } from 'next/server'
import { getAllCards, insertCard } from '@/lib/db'

export async function GET() {
  try {
    const cards = getAllCards()
    return NextResponse.json(cards)
  } catch (err) {
    console.error('[GET /api/cards]', err)
    return NextResponse.json({ error: 'Failed to fetch cards' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { card_name, set_name, card_number, error_type, condition, purchase_price, notes } = body

    if (!card_name?.trim() || !set_name?.trim() || !card_number?.trim() || !error_type?.trim()) {
      return NextResponse.json({ error: 'card_name, set_name, card_number and error_type are required' }, { status: 400 })
    }

    const card = insertCard({
      card_name: card_name.trim(),
      set_name: set_name.trim(),
      card_number: card_number.trim(),
      error_type: error_type.trim(),
      condition: condition?.trim() || null,
      purchase_price: purchase_price != null ? Number(purchase_price) : null,
      notes: notes?.trim() || null,
    })

    return NextResponse.json(card, { status: 201 })
  } catch (err) {
    console.error('[POST /api/cards]', err)
    return NextResponse.json({ error: 'Failed to create card' }, { status: 500 })
  }
}
