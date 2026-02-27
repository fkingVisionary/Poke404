import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Poke404 — Error Card Tracker',
  description: 'Track and price-check Pokemon error cards. #404 Luxio.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-surface-base text-gray-100 antialiased min-h-screen font-sans">
        {children}
      </body>
    </html>
  )
}
