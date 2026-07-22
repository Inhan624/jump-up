'use client'

import { useMemo, useState } from 'react'
import { Gem, Search } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { VocabCard } from '@/components/vocab-card'
import { SAMPLE_VOCABULARY } from '@/lib/mock-data'

export default function VocabularyPage() {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return SAMPLE_VOCABULARY
    return SAMPLE_VOCABULARY.filter(
      (w) =>
        w.word.toLowerCase().includes(q) ||
        w.meaning.toLowerCase().includes(q) ||
        w.example.toLowerCase().includes(q),
    )
  }, [query])

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
        {/* Header row */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
                <Gem className="h-[18px] w-[18px] text-accent-foreground" />
              </span>
              <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                My Mine
              </h1>
            </div>
            <p className="mt-2 text-muted-foreground">
              {SAMPLE_VOCABULARY.length} words collected and counting.
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your words..."
              aria-label="Search vocabulary"
              className="w-full rounded-lg border border-input bg-card py-2.5 pl-10 pr-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/20"
            />
          </div>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((word) => (
              <VocabCard key={word.id} word={word} />
            ))}
          </div>
        ) : (
          <div className="mt-16 flex flex-col items-center justify-center gap-2 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary">
              <Search className="h-5 w-5 text-muted-foreground" />
            </span>
            <p className="text-sm font-medium text-foreground">No words found</p>
            <p className="text-sm text-muted-foreground">
              {`Nothing matches "${query}". Try another search.`}
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
