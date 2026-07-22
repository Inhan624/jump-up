import { ArrowDown, Gem, Pickaxe } from 'lucide-react'

export function MiningLoader({ foundCount = 0 }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-border bg-card px-6 py-14 text-center shadow-sm">
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        <Pickaxe className="wm-swing h-7 w-7" strokeWidth={2.25} />
      </div>
      <p className="text-sm font-semibold text-foreground">Mining...</p>

      <ArrowDown className="h-4 w-4 text-muted-foreground" />

      <div className="wm-sparkle flex h-14 w-14 items-center justify-center rounded-xl bg-accent">
        <Gem className="h-7 w-7 text-accent-foreground" />
      </div>

      <ArrowDown className="h-4 w-4 text-muted-foreground" />

      <p className="text-base font-bold text-foreground">
        {foundCount} valuable words found
      </p>
    </div>
  )
}
