import { useState } from "react";
import { Check, Gem, Pickaxe } from "lucide-react";

export function GemWordCard({ word }) {
  const [mined, setMined] = useState(false);

  return (
    <article className="flex flex-col rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-accent">
          <Gem className="h-4 w-4 text-accent-foreground" />
        </span>

        <h3 className="text-lg font-bold text-foreground">
          {word.word}
        </h3>
      </div>

      <dl className="mt-4 space-y-3 text-sm">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Meaning
          </dt>

          <dd className="mt-0.5 font-medium text-foreground">
            {word.meaning}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Example
          </dt>

          <dd className="mt-0.5 leading-relaxed text-muted-foreground">
            "{word.example}"
          </dd>
        </div>
      </dl>

      <button
        type="button"
        onClick={() => setMined((v) => !v)}
        aria-pressed={mined}
        className={`mt-5 inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${mined ? "bg-secondary text-muted-foreground" : "bg-accent text-accent-foreground hover:bg-accent-strong"}`}
      >
        {mined ? (
          <>
            <Check className="h-4 w-4" />
            Mined
          </>
        ) : (
          <>
            <Pickaxe className="h-4 w-4" />
            Mine
          </>
        )}
      </button>
    </article>
  );
}
