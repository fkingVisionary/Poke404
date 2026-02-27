import Database from 'better-sqlite3'
import path from 'path'
import fs from 'fs'

const DB_DIR = path.join(process.cwd(), 'data')
const DB_PATH = path.join(DB_DIR, 'poke404.db')

// Ensure the data/ directory exists before opening the database
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true })
}

const db = new Database(DB_PATH)

// WAL mode for safer concurrent access
db.pragma('journal_mode = WAL')

// Auto-create table on first run
db.exec(`
  CREATE TABLE IF NOT EXISTS cards (
    id             INTEGER PRIMARY KEY AUTOINCREMENT,
    card_name      TEXT    NOT NULL,
    set_name       TEXT    NOT NULL,
    card_number    TEXT    NOT NULL,
    error_type     TEXT    NOT NULL,
    condition      TEXT,
    purchase_price REAL,
    notes          TEXT,
    created_at     TEXT    NOT NULL DEFAULT (datetime('now'))
  )
`)

export interface Card {
  id: number
  card_name: string
  set_name: string
  card_number: string
  error_type: string
  condition: string | null
  purchase_price: number | null
  notes: string | null
  created_at: string
}

export interface NewCard {
  card_name: string
  set_name: string
  card_number: string
  error_type: string
  condition?: string | null
  purchase_price?: number | null
  notes?: string | null
}

export function getAllCards(): Card[] {
  return db.prepare('SELECT * FROM cards ORDER BY created_at DESC').all() as Card[]
}

export function insertCard(data: NewCard): Card {
  const result = db
    .prepare(
      `INSERT INTO cards (card_name, set_name, card_number, error_type, condition, purchase_price, notes)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      data.card_name,
      data.set_name,
      data.card_number,
      data.error_type,
      data.condition ?? null,
      data.purchase_price ?? null,
      data.notes ?? null
    )
  return db.prepare('SELECT * FROM cards WHERE id = ?').get(result.lastInsertRowid) as Card
}

export function deleteCard(id: number): boolean {
  const result = db.prepare('DELETE FROM cards WHERE id = ?').run(id)
  return result.changes > 0
}

export default db
