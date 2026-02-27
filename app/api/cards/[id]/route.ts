import { NextRequest, NextResponse } from 'next/server'
import { deleteCard } from '@/lib/db'

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idStr } = await params
    const id = Number(idStr)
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
