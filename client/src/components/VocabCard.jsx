import { CalendarDays, Gem } from 'lucide-react'

export function VocabCard({ word }) {
  return (
    <article className="flex flex-col rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-accent">
          <Gem className="h-4 w-4 text-accent-foreground" />
        </span>
        <h3 className="text-lg font-bold text-foreground">{word.word}</h3>
        <span className="ml-auto text-sm font-medium text-muted-foreground">
          {word.meaning}
        </span>
      </div>

      <p className="mt-4 border-l-2 border-accent pl-3 text-sm leading-relaxed text-muted-foreground">
        {`"${word.example}"`}
      </p>

      <div className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
        <CalendarDays className="h-3.5 w-3.5" />
        <span>Saved {word.savedAt}</span>
      </div>
    </article>
  )
}
