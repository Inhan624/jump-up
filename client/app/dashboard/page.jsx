'use client'

import { useRef, useState } from 'react'
import { Pickaxe } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { MiningLoader } from '@/components/mining-loader'
import { AnalysisResult } from '@/components/analysis-result'
import { SAMPLE_ANALYSIS } from '@/lib/mock-data'

type Stage = 'idle' | 'mining' | 'done'

export default function DashboardPage() {
  const [sentence, setSentence] = useState('')
  const [stage, setStage] = useState<Stage>('idle')
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const startMining = () => {
    if (!sentence.trim()) return
    setStage('mining')
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setStage('done'), 2200)
  }

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
        {/* Title */}
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold tracking-tight text-foreground text-balance sm:text-3xl">
            Mine valuable words from your sentences
          </h1>
          <p className="mt-2 text-pretty text-muted-foreground">
            Paste an English sentence and let WordMine surface the words worth
            keeping.
          </p>
        </div>

        {/* Input */}
        <div className="mt-6 rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
          <label htmlFor="sentence" className="sr-only">
            English sentence
          </label>
          <textarea
            id="sentence"
            value={sentence}
            onChange={(e) => setSentence(e.target.value)}
            rows={4}
            placeholder="Paste your English sentence here..."
            className="w-full resize-none rounded-lg bg-transparent p-2 text-base leading-relaxed text-foreground outline-none placeholder:text-muted-foreground"
          />
          <div className="mt-2 flex items-center justify-between gap-3 border-t border-border pt-3">
            <span className="text-xs text-muted-foreground">
              {sentence.trim().length} characters
            </span>
            <button
              type="button"
              onClick={startMining}
              disabled={!sentence.trim() || stage === 'mining'}
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Pickaxe className="h-4 w-4" />
              Start Mining
            </button>
          </div>
        </div>

        {/* Sample hint */}
        {stage === 'idle' && !sentence && (
          <button
            type="button"
            onClick={() => setSentence(SAMPLE_ANALYSIS.sentence)}
            className="mt-4 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            {`Try a sample: "${SAMPLE_ANALYSIS.sentence}"`}
          </button>
        )}

        {/* Results */}
        <div className="mt-8">
          {stage === 'mining' && (
            <MiningLoader foundCount={SAMPLE_ANALYSIS.words.length} />
          )}
          {stage === 'done' && <AnalysisResult analysis={SAMPLE_ANALYSIS} />}
        </div>
      </main>
    </div>
  )
}
