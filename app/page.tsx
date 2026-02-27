'use client'

import { useState } from 'react'
import Nav from './_components/Nav'
import CollectionSection from './_components/CollectionSection'
import PriceLookupSection from './_components/PriceLookupSection'

type Section = 'collection' | 'lookup'

export default function Home() {
  const [section, setSection] = useState<Section>('collection')

  return (
    <div className="min-h-screen bg-surface-base">
      <Nav active={section} onChange={setSection} />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        {section === 'collection' ? (
          <CollectionSection />
        ) : (
          <PriceLookupSection />
        )}
      </main>
    </div>
  )
}
