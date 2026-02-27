import { NextRequest, NextResponse } from 'next/server'
import { deleteCard } from '@/lib/db'

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = Number(params.id)
    if (isNaN(id) || id <= 0) {
      return NextResponse.json({ error: 'Invalid id' }, { status: 400 })
    }

    const deleted = deleteCard(id)
    if (!deleted) {
      return NextResponse.json({ error: 'Card not found' }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[DELETE /api/cards/:id]', err)
    return NextResponse.json({ error: 'Failed to delete card' }, { status: 500 })
  }
}
